import React, { useEffect, useState } from 'react';
import { FileScan, Upload, Trash2, Eye, Download, ShieldAlert, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';
import { apiRequest, downloadProtectedFile } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';

const DOC_TYPES = [
  'Aadhaar Card',
  'PAN Card',
  'Income Certificate',
  'Caste Certificate',
  'Domicile Certificate',
  'Ration Card',
  'Birth Certificate',
  'Bank Passbook',
  'Disability Certificate (UDID)',
  'Educational Marksheet',
  '7/12 Extract (Satbara)',
  'Other'
];

export default function DocumentsPage() {
  const { lang, t } = useLanguage();
  const { addToast } = useToast();

  const [documents, setDocuments] = useState([]);
  const [members, setMembers] = useState([]);
  const [schemes, setSchemes] = useState([]);

  const [file, setFile] = useState(null);
  const [docType, setDocType] = useState('Income Certificate');
  const [memberId, setMemberId] = useState('');
  const [consent, setConsent] = useState(true);
  const [uploading, setUploading] = useState(false);

  const [selectedSchemeId, setSelectedSchemeId] = useState('');
  const [checklist, setChecklist] = useState(null);

  const loadAll = async () => {
    try {
      const [docsRes, famRes, schRes] = await Promise.all([
        apiRequest('/documents'),
        apiRequest('/family'),
        apiRequest(`/schemes?lang=${lang}&limit=100`)
      ]);
      setDocuments(docsRes.documents || []);
      setMembers(famRes.members || []);
      setSchemes(schRes.items || []);
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  useEffect(() => {
    loadAll();
  }, [lang]);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return addToast('Select a PDF, JPG, or PNG document first.', 'error');
    if (!consent) return addToast('Please accept OCR consent before uploading.', 'error');

    setUploading(true);
    try {
      const form = new FormData();
      form.append('file', file);
      form.append('doc_type', docType);
      if (memberId) form.append('family_member_id', memberId);
      form.append('consent_given', String(consent));

      await apiRequest('/documents/upload', { method: 'POST', body: form, isFormData: true });
      setFile(null);
      addToast('Document uploaded and scanned with OCR!', 'success');
      loadAll();
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setUploading(false);
    }
  };

  const handlePreview = async (id) => {
    try {
      const { signedUrl } = await apiRequest(`/documents/${id}/preview`);
      window.open(signedUrl, '_blank', 'noopener,noreferrer');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleDelete = async (id) => {
    try {
      await apiRequest(`/documents/${id}`, { method: 'DELETE' });
      setDocuments((prev) => prev.filter((d) => d.id !== id));
      addToast('Document deleted from private storage.', 'info');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const loadChecklist = async (schemeId) => {
    setSelectedSchemeId(schemeId);
    if (!schemeId) {
      setChecklist(null);
      return;
    }
    try {
      const qs = memberId ? `?family_member_id=${memberId}&lang=${lang}` : `?lang=${lang}`;
      const data = await apiRequest(`/documents/checklist/${schemeId}${qs}`);
      setChecklist(data);
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const statusBadge = (status) => {
    if (status === 'Verified') return <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 inline-flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Verified</span>;
    if (status === 'Mismatch Detected' || status === 'Expired') return <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-red-100 text-red-800 inline-flex items-center gap-1"><XCircle className="w-3 h-3" /> {status}</span>;
    return <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 inline-flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> {status}</span>;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold flex items-center gap-2">
          <FileScan className="w-6 h-6 text-brand-600" /> {t('documents.title')}
        </h1>
        <p className="text-sm text-slate-500">{t('documents.subtitle')}</p>
      </div>

      <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex gap-2">
        <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
        <span>{t('documents.ocrNotice')}</span>
      </div>

      {/* Upload Form */}
      <form
        onSubmit={handleUpload}
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm"
      >
        <h2 className="text-lg font-bold">{t('documents.uploadTitle')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">{t('documents.docType')}</label>
            <select
              value={docType}
              onChange={(e) => setDocType(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            >
              {DOC_TYPES.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">{t('documents.forMember')}</label>
            <select
              value={memberId}
              onChange={(e) => setMemberId(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            >
              <option value="">{t('documents.self')}</option>
              {members.map((m) => (
                <option key={m.id} value={m.id}>{m.full_name} ({m.relationship})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">File (PDF, JPG, PNG — Max 5MB)</label>
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full text-xs file:mr-3 file:py-2 file:px-3 file:rounded-xl file:border-0 file:bg-brand-50 file:text-brand-700 file:font-semibold"
            />
          </div>
        </div>

        <label className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5"
          />
          <span>{t('documents.consentLabel')}</span>
        </label>

        <button
          type="submit"
          disabled={uploading}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white text-sm font-semibold"
        >
          <Upload className="w-4 h-4" />
          {uploading ? 'Scanning with OpenCV + Tesseract...' : t('documents.uploadBtn')}
        </button>
      </form>

      {/* Uploaded Documents & OCR Results */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
        <h2 className="text-lg font-bold">My Verified & Scanned Documents ({documents.length})</h2>
        {documents.length === 0 ? (
          <p className="text-sm text-slate-500">No documents uploaded yet.</p>
        ) : (
          <div className="space-y-3">
            {documents.map((doc) => {
              const ext = Array.isArray(doc.document_extracted_data) ? doc.document_extracted_data[0] : doc.document_extracted_data;
              const ver = Array.isArray(doc.document_verification_results) ? doc.document_verification_results[0] : doc.document_verification_results;
              return (
                <div key={doc.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex flex-wrap justify-between items-center gap-2">
                    <div>
                      <div className="font-bold text-sm">{doc.doc_type} — <span className="text-slate-500 font-normal">{doc.file_name}</span></div>
                      <div className="text-xs text-slate-500">
                        Owner: {doc.family_members ? `${doc.family_members.full_name} (${doc.family_members.relationship})` : 'Self'}
                        {ver && ` • Confidence: ${ver.confidence_score}%`}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {ver && statusBadge(ver.verification_status)}
                      <button onClick={() => handlePreview(doc.id)} className="p-1.5 rounded-lg border hover:bg-slate-50 dark:hover:bg-slate-800" title="Secure Preview">
                        <Eye className="w-4 h-4 text-brand-600" />
                      </button>
                      <button onClick={() => handleDelete(doc.id)} className="p-1.5 rounded-lg border hover:bg-red-50" title="Delete">
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </div>

                  {ext && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-slate-50 dark:bg-slate-800/70 p-3 rounded-lg">
                      <div><strong>Extracted Name:</strong> {ext.extracted_name || '—'}</div>
                      <div><strong>DOB:</strong> {ext.extracted_dob || '—'}</div>
                      <div><strong>Income:</strong> {ext.extracted_income ? `Rs. ${Number(ext.extracted_income).toLocaleString('en-IN')}` : '—'}</div>
                      <div><strong>Masked ID/Cert:</strong> {ext.certificate_number_masked || '—'}</div>
                    </div>
                  )}

                  {ver?.mismatches_json?.length > 0 && (
                    <div className="text-xs text-red-600 bg-red-50 dark:bg-red-950/30 p-2.5 rounded-lg">
                      <strong>Mismatches:</strong> {ver.mismatches_json.join(' | ')}
                    </div>
                  )}
                  {ver?.advisory_note && (
                    <div className="text-[11px] text-slate-500">{ver.advisory_note}</div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Scheme-Wise Document Checklist */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold">{t('documents.checklistTitle')}</h2>
          {selectedSchemeId && (
            <button
              onClick={() => downloadProtectedFile(`/documents/checklist/${selectedSchemeId}/pdf`, 'document-checklist.pdf')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold"
            >
              <Download className="w-4 h-4" /> {t('documents.downloadPdf')}
            </button>
          )}
        </div>

        <select
          value={selectedSchemeId}
          onChange={(e) => loadChecklist(e.target.value)}
          className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
        >
          <option value="">{t('documents.selectScheme')}</option>
          {schemes.map((s) => (
            <option key={s.id} value={s.id}>{s.localized?.scheme_name}</option>
          ))}
        </select>

        {checklist && (
          <div className="space-y-2.5">
            {checklist.checklist.map((item, idx) => (
              <div key={idx} className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-wrap justify-between items-center gap-2">
                <div>
                  <div className="font-bold text-sm">{item.doc_type}</div>
                  <div className="text-xs text-slate-500">{item.explanation}</div>
                </div>
                {statusBadge(item.status)}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
