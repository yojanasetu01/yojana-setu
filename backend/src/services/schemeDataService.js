import { supabaseAnon, isSupabaseConfigured } from '../config/supabase.js';

const SCHEME_SELECT = `
  *,
  scheme_translations(*),
  scheme_eligibility_rules(*),
  scheme_benefits(*),
  scheme_required_documents(*),
  scheme_sources(*)
`;

export function formatSchemeForLang(scheme, lang = 'en') {
  const translations = scheme.scheme_translations || [];
  const chosen =
    translations.find((t) => t.language === lang) ||
    translations.find((t) => t.language === 'en') ||
    translations[0] ||
    {};

  const transMap = {};
  for (const t of translations) {
    transMap[t.language] = t;
  }

  return {
    ...scheme,
    localized: {
      language: chosen.language || lang,
      scheme_name: chosen.scheme_name || scheme.scheme_code,
      purpose: chosen.purpose || '',
      description: chosen.description || '',
      target_beneficiary_text: chosen.target_beneficiary_text || scheme.target_beneficiaries,
      benefits_summary: chosen.benefits_summary || '',
      eligibility_summary: chosen.eligibility_summary || '',
      application_procedure: chosen.application_procedure || ''
    },
    translations_map: transMap
  };
}

export async function fetchAllSchemesFromDb({ includeInactive = false } = {}) {
  if (!isSupabaseConfigured()) {
    throw new Error('Supabase is not configured. Please set SUPABASE_URL and SUPABASE_ANON_KEY.');
  }
  let query = supabaseAnon.from('schemes').select(SCHEME_SELECT).order('scheme_code', { ascending: true });
  if (!includeInactive) {
    query = query.neq('status', 'Inactive');
  }
  const { data, error } = await query;
  if (error) throw new Error(`Database error fetching schemes: ${error.message}`);
  return data || [];
}

export async function fetchSchemeByIdFromDb(idOrCode) {
  if (!isSupabaseConfigured()) {
    throw new Error('Supabase is not configured.');
  }
  const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(idOrCode);
  const isNumericId = /^\d+$/.test(idOrCode);
  const col = isUuid || isNumericId ? 'id' : 'scheme_code';
  const { data, error } = await supabaseAnon.from('schemes').select(SCHEME_SELECT).eq(col, idOrCode).single();
  if (error) return null;
  return data;
}
