import {
  fetchAllSchemesFromDb,
  fetchSchemeByIdFromDb,
  formatSchemeForLang
} from '../services/schemeDataService.js';

export async function listSchemes(req, res) {
  try {
    const {
      lang = 'en',
      search = '',
      gov_level = '',
      department = '',
      category = '',
      beneficiary = '',
      state = '',
      sort = 'name',
      page = '1',
      limit = '12'
    } = req.query;

    const raw = await fetchAllSchemesFromDb();
    let formatted = raw.map((s) => formatSchemeForLang(s, lang));

    if (search) {
      const q = search.toLowerCase();
      formatted = formatted.filter(
        (s) =>
          s.localized.scheme_name.toLowerCase().includes(q) ||
          s.localized.purpose.toLowerCase().includes(q) ||
          s.department.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q) ||
          s.scheme_code.toLowerCase().includes(q) ||
          Object.values(s.translations_map || {}).some((t) =>
            (t.scheme_name || '').toLowerCase().includes(q)
          )
      );

      // Save search history if user is authenticated
      if (req.user && req.supabase) {
        await req.supabase.from('search_history').insert({
          user_id: req.user.id,
          query: search,
          filters: { gov_level, category, state }
        });
      }
    }

    if (gov_level) formatted = formatted.filter((s) => s.gov_level === gov_level);
    if (department) formatted = formatted.filter((s) => s.department.toLowerCase().includes(department.toLowerCase()));
    if (category) formatted = formatted.filter((s) => s.category === category);
    if (beneficiary) {
      formatted = formatted.filter((s) =>
        s.target_beneficiaries.toLowerCase().includes(beneficiary.toLowerCase())
      );
    }
    if (state) {
      formatted = formatted.filter(
        (s) => s.state_applicable === state || s.state_applicable === 'All India'
      );
    }

    if (sort === 'verified') {
      formatted.sort((a, b) => new Date(b.last_verified_date) - new Date(a.last_verified_date));
    } else {
      formatted.sort((a, b) => a.localized.scheme_name.localeCompare(b.localized.scheme_name));
    }

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 12));
    const total = formatted.length;
    const totalPages = Math.max(1, Math.ceil(total / limitNum));
    const items = formatted.slice((pageNum - 1) * limitNum, pageNum * limitNum);

    // Distinct filter metadata
    const categories = [...new Set(raw.map((s) => s.category))].sort();
    const departments = [...new Set(raw.map((s) => s.department))].sort();

    return res.json({
      items,
      pagination: { page: pageNum, limit: limitNum, total, totalPages },
      facets: { categories, departments }
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function getSchemeDetail(req, res) {
  try {
    const { id } = req.params;
    const { lang = 'en' } = req.query;
    const scheme = await fetchSchemeByIdFromDb(id);
    if (!scheme) {
      return res.status(404).json({ error: 'Scheme not found.' });
    }
    return res.json(formatSchemeForLang(scheme, lang));
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function compareSchemes(req, res) {
  try {
    const { scheme_ids = [], lang = 'en' } = req.body;
    if (!Array.isArray(scheme_ids) || scheme_ids.length < 2) {
      return res.status(400).json({ error: 'Select at least 2 schemes to compare.' });
    }
    const all = await fetchAllSchemesFromDb();
    const selectedIds = new Set(scheme_ids.map(String));
    const selected = all
      .filter((s) => selectedIds.has(String(s.id)) || selectedIds.has(String(s.scheme_code)))
      .map((s) => formatSchemeForLang(s, lang));

    if (req.user && req.supabase && selected.length >= 2) {
      await req.supabase.from('scheme_comparisons').insert({
        user_id: req.user.id,
        scheme_ids: selected.map((s) => s.id)
      });
    }

    return res.json({ schemes: selected });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function submitFeedbackReport(req, res) {
  try {
    const { scheme_id = null, report_type, message } = req.body;
    if (!message || message.trim().length < 5) {
      return res.status(400).json({ error: 'Please provide a descriptive message (at least 5 characters).' });
    }
    const { data, error } = await req.supabase
      .from('feedback_reports')
      .insert({
        user_id: req.user.id,
        scheme_id,
        report_type: report_type || 'general_feedback',
        message: message.trim()
      })
      .select()
      .single();
    if (error) return res.status(400).json({ error: error.message });
    return res.status(201).json({ report: data });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
