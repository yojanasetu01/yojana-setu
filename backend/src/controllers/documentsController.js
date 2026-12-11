import PDFDocument from 'pdfkit';
import { fetchSchemeByIdFromDb, formatSchemeForLang } from '../services/schemeDataService.js';

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:8000';

export async function listDocuments(req, res) {
  try {
    const { family_member_id = null } = req.query;
    let query = req.supabase
      .from('user_documents')
      .select(`
        *,
        document_extracted_data(*),
        document_verification_results(*),
        family_members(full_name, relationship)
      `)
      .eq('user_id', req.user.id)
      .order('uploaded_at', { ascending: false });

    if (family_member_id) {
      query = query.eq('family_member_id', family_member_id);
    }

    const { data, error } = await query;
    if (error) return res.status(400).json({ error: error.message });
    return res.json({ documents: data || [] });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function uploadAndProcessDocument(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No document file uploaded.' });
    }
    const { doc_type = 'Other', family_member_id = null, consent_given = 'true' } = req.body;

    if (consent_given !== 'true' && consent_given !== true) {
      return res.status(400).json({
        error: 'Explicit user consent is required before OCR extraction and document storage.'
      });
    }

    const safeFileName = req.file.originalname.replace(/[^a-zA-Z0-9.\-_]/g, '_');
    const storagePath = `${req.user.id}/${Date.now()}_${safeFileName}`;

    // 1. Upload securely to private Supabase Storage bucket `documents`
    const { error: uploadErr } = await req.supabase.storage
      .from('documents')
      .upload(storagePath, req.file.buffer, {
        contentType: req.file.mimetype,
        upsert: false
      });

    if (uploadErr) {
      return res.status(400).json({ error: `Storage upload failed: ${uploadErr.message}` });
    }

    // 2. Insert document record
    const { data: docRow, error: dbErr } = await req.supabase
      .from('user_documents')
      .insert({
        user_id: req.user.id,
        family_member_id: family_member_id || null,
        doc_type,
        file_name: safeFileName,
        storage_path: storagePath,
        mime_type: req.file.mimetype,
        file_size: req.file.size,
        consent_given: true
      })
      .select()
      .single();

    if (dbErr) {
      return res.status(400).json({ error: dbErr.message });
    }

    // Determine target profile for OCR comparison
    let compareProfile = req.profile;
    if (family_member_id) {
      const { data: fm } = await req.supabase
        .from('family_members')
        .select('*')
        .eq('id', family_member_id)
        .eq('user_id', req.user.id)
        .single();
      if (fm) {
        compareProfile = { ...fm, annual_family_income: fm.annual_income };
      }
    }

    // 3. Call Python OpenCV + Tesseract OCR service
    let ocrOutput = null;
    try {
      const form = new FormData();
      const blob = new Blob([req.file.buffer], { type: req.file.mimetype });
      form.append('file', blob, safeFileName);
      form.append('declared_doc_type', doc_type);
      form.append(
        'user_profile_json',
        JSON.stringify({
          full_name: compareProfile?.full_name || '',
          annual_family_income: compareProfile?.annual_family_income ?? null,
          date_of_birth: compareProfile?.date_of_birth || null
        })
      );

      const mlRes = await fetch(`${ML_SERVICE_URL}/ocr/process`, {
        method: 'POST',
        body: form,
        signal: AbortSignal.timeout(20000)
      });
      if (!mlRes.ok) throw new Error(`OCR status ${mlRes.status}`);
      ocrOutput = await mlRes.json();
    } catch {
      ocrOutput = {
        ocr_method: 'ocr_service_unavailable',
        extracted_data: {
          extracted_name: null,
          extracted_dob: null,
          extracted_address: null,
          certificate_number_masked: null,
          extracted_income: null,
          issue_date: null,
          validity_date: null,
          language_detected: 'en',
          raw_snippet_masked: ''
        },
        verification: {
          detected_doc_type: doc_type,
          verification_status: 'Needs Review',
          confidence_score: 0,
          mismatches: [],
          missing_fields: ['OCR service offline - manual verification needed'],
          advisory_note: 'OCR microservice unreachable; document stored securely for manual review.'
        }
      };
    }

    const ext = ocrOutput.extracted_data || {};
    const ver = ocrOutput.verification || {};

    // 4. Persist masked OCR extraction & verification result
    await req.supabase.from('document_extracted_data').insert({
      document_id: docRow.id,
      extracted_name: ext.extracted_name,
      extracted_dob: ext.extracted_dob,
      extracted_address: ext.extracted_address,
      certificate_number_masked: ext.certificate_number_masked,
      extracted_income: ext.extracted_income,
      issue_date: ext.issue_date,
      validity_date: ext.validity_date,
      language_detected: ext.language_detected,
      ocr_confidence: ver.confidence_score || 0,
      raw_snippet_masked: ext.raw_snippet_masked
    });

    await req.supabase.from('document_verification_results').insert({
      document_id: docRow.id,
      detected_doc_type: ver.detected_doc_type || doc_type,
      verification_status: ver.verification_status || 'Needs Review',
      confidence_score: ver.confidence_score || 0,
      mismatches_json: ver.mismatches || [],
      missing_fields_json: ver.missing_fields || [],
      advisory_note: ver.advisory_note || 'OCR checks are advisory only.'
    });

    return res.status(201).json({
      document: docRow,
      ocr: ocrOutput
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function getDocumentSignedUrl(req, res) {
  try {
    const { id } = req.params;
    const { data: doc, error } = await req.supabase
      .from('user_documents')
      .select('*')
      .eq('id', id)
      .eq('user_id', req.user.id)
      .single();
    if (error || !doc) return res.status(404).json({ error: 'Document not found.' });

    const { data: signed, error: signErr } = await req.supabase.storage
      .from('documents')
      .createSignedUrl(doc.storage_path, 120);
    if (signErr) return res.status(400).json({ error: signErr.message });

    return res.json({ signedUrl: signed.signedUrl, expiresInSeconds: 120 });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function deleteDocument(req, res) {
  try {
    const { id } = req.params;
    const { data: doc, error } = await req.supabase
      .from('user_documents')
      .select('*')
      .eq('id', id)
      .eq('user_id', req.user.id)
      .single();
    if (error || !doc) return res.status(404).json({ error: 'Document not found.' });

    await req.supabase.storage.from('documents').remove([doc.storage_path]);
    await req.supabase.from('user_documents').delete().eq('id', id).eq('user_id', req.user.id);

    return res.json({ deleted: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function getSchemeDocumentChecklist(req, res) {
  try {
    const { schemeId } = req.params;
    const { family_member_id = null, lang = 'en' } = req.query;

    const rawScheme = await fetchSchemeByIdFromDb(schemeId);
    if (!rawScheme) return res.status(404).json({ error: 'Scheme not found.' });
    const scheme = formatSchemeForLang(rawScheme, lang);

    let docQuery = req.supabase
      .from('user_documents')
      .select('*, document_verification_results(*)')
      .eq('user_id', req.user.id);

    docQuery = family_member_id
      ? docQuery.eq('family_member_id', family_member_id)
      : docQuery.is('family_member_id', null);

    const { data: uploadedDocs } = await docQuery;
    const userDocs = uploadedDocs || [];

    const checklist = (rawScheme.scheme_required_documents || []).map((reqDoc) => {
      const matched = userDocs.find((u) => {
        const uType = (u.doc_type || '').toLowerCase();
        const rType = (reqDoc.doc_type || '').toLowerCase();
        return uType === rType || uType.includes(rType.split(' ')[0]) || rType.includes(uType.split(' ')[0]);
      });

      const verResult = matched?.document_verification_results?.[0] || matched?.document_verification_results || null;
      const explanation =
        lang === 'mr'
          ? reqDoc.description_mr
          : lang === 'hi'
            ? reqDoc.description_hi
            : reqDoc.description_en;

      return {
        doc_type: reqDoc.doc_type,
        is_mandatory: reqDoc.is_mandatory,
        explanation,
        status: matched ? verResult?.verification_status || 'Uploaded' : 'Missing Document',
        uploaded_document: matched || null,
        mismatches: verResult?.mismatches_json || []
      };
    });

    return res.json({
      scheme_name: scheme.localized.scheme_name,
      scheme_code: scheme.scheme_code,
      checklist
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function downloadChecklistPdf(req, res) {
  try {
    const { schemeId } = req.params;
    const { family_member_id = null } = req.query;

    const rawScheme = await fetchSchemeByIdFromDb(schemeId);
    if (!rawScheme) return res.status(404).json({ error: 'Scheme not found.' });
    const scheme = formatSchemeForLang(rawScheme, 'en');

    let docQuery = req.supabase
      .from('user_documents')
      .select('*, document_verification_results(*)')
      .eq('user_id', req.user.id);
    docQuery = family_member_id
      ? docQuery.eq('family_member_id', family_member_id)
      : docQuery.is('family_member_id', null);
    const { data: uploadedDocs } = await docQuery;
    const userDocs = uploadedDocs || [];

    const pdf = new PDFDocument({ margin: 50 });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="yojana-setu-${scheme.scheme_code}-checklist.pdf"`
    );
    pdf.pipe(res);

    pdf.fontSize(18).fillColor('#1d4ed8').text('YOJANA SETU - Document Checklist', { align: 'left' });
    pdf.moveDown(0.5);
    pdf.fontSize(13).fillColor('#111827').text(scheme.localized.scheme_name);
    pdf.fontSize(10).fillColor('#4b5563').text(`Department: ${scheme.department}`);
    pdf.text(`Official Portal: ${scheme.official_apply_url}`);
    pdf.text(`Last Verified: ${scheme.last_verified_date}`);
    pdf.moveDown(1);

    pdf.fontSize(12).fillColor('#111827').text('Required Documents Status:', { underline: true });
    pdf.moveDown(0.5);

    for (const reqDoc of rawScheme.scheme_required_documents || []) {
      const matched = userDocs.find((u) =>
        u.doc_type.toLowerCase().includes(reqDoc.doc_type.toLowerCase().split(' ')[0])
      );
      const status = matched ? 'AVAILABLE (Uploaded)' : 'MISSING (Upload Needed)';
      pdf.fontSize(11).fillColor(matched ? '#047857' : '#b91c1c').text(`[${status}] ${reqDoc.doc_type}`);
      pdf.fontSize(9).fillColor('#374151').text(`   ${reqDoc.description_en}`);
      pdf.moveDown(0.4);
    }

    pdf.moveDown(1);
    pdf
      .fontSize(8)
      .fillColor('#6b7280')
      .text(
        'Disclaimer: This platform provides informational guidance only. Final eligibility and approval for any government scheme are determined by the concerned government authority.'
      );
    pdf.end();
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
