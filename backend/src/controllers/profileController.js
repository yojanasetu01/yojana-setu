export async function getProfile(req, res) {
  try {
    const { data: profile, error } = await req.supabase
      .from('profiles')
      .select('*')
      .eq('id', req.user.id)
      .single();
    if (error) return res.status(400).json({ error: error.message });

    const { data: consents } = await req.supabase
      .from('user_consents')
      .select('*')
      .eq('user_id', req.user.id);

    return res.json({ profile, consents: consents || [] });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function updateProfile(req, res) {
  try {
    const allowedFields = [
      'full_name',
      'mobile_number',
      'date_of_birth',
      'gender',
      'state',
      'district',
      'taluka',
      'village',
      'residential_address',
      'education',
      'occupation',
      'annual_family_income',
      'caste_category',
      'disability_status',
      'disability_percentage',
      'marital_status',
      'preferred_language',
      'theme_preference',
      'avatar_url'
    ];

    const updates = {};
    for (const k of allowedFields) {
      if (req.body[k] !== undefined) {
        if (k === 'annual_family_income') {
          updates[k] = req.body[k] === '' || req.body[k] === null ? null : Number(req.body[k]);
        } else if (k === 'date_of_birth') {
          updates[k] = req.body[k] === '' ? null : req.body[k];
        } else {
          updates[k] = req.body[k];
        }
      }
    }

    const { data, error } = await req.supabase
      .from('profiles')
      .update(updates)
      .eq('id', req.user.id)
      .select()
      .single();

    if (error) return res.status(400).json({ error: error.message });
    return res.json({ profile: data });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function updateConsents(req, res) {
  try {
    const { consent_type, granted } = req.body;
    const { data, error } = await req.supabase
      .from('user_consents')
      .upsert(
        {
          user_id: req.user.id,
          consent_type,
          granted: Boolean(granted),
          updated_at: new Date().toISOString()
        },
        { onConflict: 'user_id,consent_type' }
      )
      .select()
      .single();

    if (error) return res.status(400).json({ error: error.message });
    return res.json({ consent: data });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function listSavedSchemes(req, res) {
  try {
    const { data, error } = await req.supabase
      .from('saved_schemes')
      .select('*, schemes(*, scheme_translations(*), scheme_benefits(*))')
      .eq('user_id', req.user.id)
      .order('created_at', { ascending: false });
    if (error) return res.status(400).json({ error: error.message });
    return res.json({ saved: data || [] });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function toggleSavedScheme(req, res) {
  try {
    const { scheme_id } = req.body;
    const { data: existing } = await req.supabase
      .from('saved_schemes')
      .select('id')
      .eq('user_id', req.user.id)
      .eq('scheme_id', scheme_id)
      .maybeSingle();

    if (existing) {
      await req.supabase.from('saved_schemes').delete().eq('id', existing.id);
      return res.json({ saved: false });
    }
    await req.supabase.from('saved_schemes').insert({ user_id: req.user.id, scheme_id });
    return res.json({ saved: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function exportPersonalData(req, res) {
  try {
    const [prof, fam, docs, elig, saved] = await Promise.all([
      req.supabase.from('profiles').select('*').eq('id', req.user.id).single(),
      req.supabase.from('family_members').select('*').eq('user_id', req.user.id),
      req.supabase.from('user_documents').select('id, doc_type, file_name, uploaded_at').eq('user_id', req.user.id),
      req.supabase.from('eligibility_results').select('scheme_id, status, evaluated_at').eq('user_id', req.user.id),
      req.supabase.from('saved_schemes').select('scheme_id, created_at').eq('user_id', req.user.id)
    ]);

    return res.json({
      exported_at: new Date().toISOString(),
      profile: prof.data,
      family_members: fam.data || [],
      documents: docs.data || [],
      eligibility_results: elig.data || [],
      saved_schemes: saved.data || []
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function requestAccountDeletion(req, res) {
  try {
    const { data, error } = await req.supabase
      .from('profiles')
      .update({
        deletion_requested: true,
        deletion_requested_at: new Date().toISOString()
      })
      .eq('id', req.user.id)
      .select()
      .single();

    if (error) return res.status(400).json({ error: error.message });
    return res.json({
      message: 'Account and personal data deletion request recorded.',
      profile: data
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
