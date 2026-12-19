import { fetchAllSchemesFromDb, formatSchemeForLang } from '../services/schemeDataService.js';

export async function getAdminAnalytics(req, res) {
  try {
    const [schemesRes, usersRes, docsRes, eligRes, reportsRes] = await Promise.all([
      req.supabase.from('schemes').select('id, status, gov_level, category'),
      req.supabase.from('profiles').select('id, role, created_at, deletion_requested'),
      req.supabase.from('user_documents').select('id'),
      req.supabase.from('eligibility_results').select('id, status'),
      req.supabase.from('feedback_reports').select('id, status')
    ]);

    const schemes = schemesRes.data || [];
    const users = usersRes.data || [];
    const reports = reportsRes.data || [];

    return res.json({
      totals: {
        schemes: schemes.length,
        active_schemes: schemes.filter((s) => s.status === 'Active').length,
        verification_required: schemes.filter((s) => s.status === 'Verification Required').length,
        users: users.length,
        documents_uploaded: (docsRes.data || []).length,
        eligibility_checks: (eligRes.data || []).length,
        pending_reports: reports.filter((r) => r.status === 'Pending').length
      },
      schemes_by_level: {
        Maharashtra: schemes.filter((s) => s.gov_level === 'Maharashtra').length,
        Central: schemes.filter((s) => s.gov_level === 'Central').length
      }
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function adminListSchemes(req, res) {
  try {
    const raw = await fetchAllSchemesFromDb({ includeInactive: true });
    return res.json({ schemes: raw.map((s) => formatSchemeForLang(s, req.query.lang || 'en')) });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function adminCreateScheme(req, res) {
  try {
    const { scheme, translations = {}, rules = [], benefits = [], documents = [] } = req.body;
    const { data: created, error } = await req.supabase
      .from('schemes')
      .insert(scheme)
      .select()
      .single();

    if (error) return res.status(400).json({ error: error.message });

    const transRows = Object.entries(translations).map(([lang, val]) => ({
      scheme_id: created.id,
      language: lang,
      ...val
    }));
    if (transRows.length > 0) {
      const { error: translationError } = await req.supabase.from('scheme_translations').insert(transRows);
      if (translationError) {
        await req.supabase.from('schemes').delete().eq('id', created.id);
        return res.status(400).json({ error: `Failed to save scheme details: ${translationError.message}` });
      }
    }
    if (rules.length > 0) {
      await req.supabase.from('scheme_eligibility_rules').insert(rules.map((r) => ({ scheme_id: created.id, ...r })));
    }
    if (benefits.length > 0) {
      await req.supabase.from('scheme_benefits').insert(benefits.map((b) => ({ scheme_id: created.id, ...b })));
    }
    if (documents.length > 0) {
      const { error: documentError } = await req.supabase
        .from('scheme_required_documents')
        .insert(documents.map((d) => ({ scheme_id: created.id, ...d })));
      if (documentError) {
        await req.supabase.from('schemes').delete().eq('id', created.id);
        return res.status(400).json({ error: `Failed to save required documents: ${documentError.message}` });
      }
    }

    await req.supabase.from('scheme_verification_history').insert({
      scheme_id: created.id,
      previous_value: null,
      new_value: created,
      updated_by: req.user.id,
      reason: 'Admin created new verified scheme'
    });

    await req.supabase.from('admin_audit_logs').insert({
      admin_id: req.user.id,
      action: 'CREATE_SCHEME',
      target_table: 'schemes',
      target_id: created.id,
      details: { scheme_code: created.scheme_code }
    });

    return res.status(201).json({ scheme: created });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function adminUpdateScheme(req, res) {
  try {
    const { id } = req.params;
    const { updates, translations, reason = 'Admin verification update' } = req.body;

    const { data: prev } = await req.supabase.from('schemes').select('*').eq('id', id).single();
    if (!prev) return res.status(404).json({ error: 'Scheme not found.' });

    const { data: updated, error } = await req.supabase
      .from('schemes')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) return res.status(400).json({ error: error.message });

    if (translations && typeof translations === 'object') {
      const transRows = Object.entries(translations).map(([lang, val]) => ({
        scheme_id: id,
        language: lang,
        ...val
      }));
      if (transRows.length > 0) {
        await req.supabase.from('scheme_translations').upsert(transRows, { onConflict: 'scheme_id,language' });
      }
    }

    await req.supabase.from('scheme_verification_history').insert({
      scheme_id: id,
      previous_value: prev,
      new_value: updated,
      updated_by: req.user.id,
      reason
    });

    await req.supabase.from('admin_audit_logs').insert({
      admin_id: req.user.id,
      action: 'UPDATE_SCHEME',
      target_table: 'schemes',
      target_id: id,
      details: { reason }
    });

    return res.json({ scheme: updated });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function adminDeleteScheme(req, res) {
  try {
    const { id } = req.params;
    const { data: scheme, error: findError } = await req.supabase
      .from('schemes')
      .select('id, scheme_code')
      .eq('id', id)
      .single();

    if (findError || !scheme) {
      return res.status(404).json({ error: 'Scheme not found.' });
    }

    const { error: deleteError } = await req.supabase
      .from('schemes')
      .delete()
      .eq('id', id);

    if (deleteError) {
      return res.status(400).json({ error: deleteError.message });
    }

    await req.supabase.from('admin_audit_logs').insert({
      admin_id: req.user.id,
      action: 'DELETE_SCHEME',
      target_table: 'schemes',
      target_id: id,
      details: { scheme_code: scheme.scheme_code }
    });

    return res.json({ deleted: true, scheme_code: scheme.scheme_code });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function adminGetAuditAndHistory(req, res) {
  try {
    const [auditRes, histRes, reportsRes, usersRes] = await Promise.all([
      req.supabase
        .from('admin_audit_logs')
        .select('*, profiles(full_name, email)')
        .order('created_at', { ascending: false })
        .limit(50),
      req.supabase
        .from('scheme_verification_history')
        .select('*, schemes(scheme_code), profiles(full_name)')
        .order('updated_at', { ascending: false })
        .limit(50),
      req.supabase
        .from('feedback_reports')
        .select('*, schemes(scheme_code), profiles(full_name, email)')
        .order('created_at', { ascending: false }),
      req.supabase
        .from('profiles')
        .select('id, full_name, email, role, state, district, deletion_requested, created_at')
        .order('created_at', { ascending: false })
    ]);

    return res.json({
      audit_logs: auditRes.data || [],
      verification_history: histRes.data || [],
      feedback_reports: reportsRes.data || [],
      users: usersRes.data || []
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function adminResolveFeedback(req, res) {
  try {
    const { id } = req.params;
    const { status = 'Resolved', admin_notes = '' } = req.body;
    const { data, error } = await req.supabase
      .from('feedback_reports')
      .update({ status, admin_notes })
      .eq('id', id)
      .select()
      .single();
    if (error) return res.status(400).json({ error: error.message });

    await req.supabase.from('admin_audit_logs').insert({
      admin_id: req.user.id,
      action: 'RESOLVE_REPORT',
      target_table: 'feedback_reports',
      target_id: id,
      details: { status }
    });

    return res.json({ report: data });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
