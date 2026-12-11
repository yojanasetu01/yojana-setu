export async function listFamilyMembers(req, res) {
  try {
    const { data, error } = await req.supabase
      .from('family_members')
      .select('*')
      .eq('user_id', req.user.id)
      .order('created_at', { ascending: true });
    if (error) return res.status(400).json({ error: error.message });
    return res.json({ members: data || [] });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function createFamilyMember(req, res) {
  try {
    const {
      full_name,
      relationship,
      date_of_birth,
      gender,
      education,
      occupation,
      annual_income,
      caste_category,
      disability_status = false,
      marital_status,
      state = 'Maharashtra',
      district
    } = req.body;

    if (!full_name || !relationship) {
      return res.status(400).json({ error: 'Full name and relationship are required.' });
    }

    const { data, error } = await req.supabase
      .from('family_members')
      .insert({
        user_id: req.user.id,
        full_name: full_name.trim(),
        relationship,
        date_of_birth: date_of_birth || null,
        gender: gender || null,
        education: education || null,
        occupation: occupation || null,
        annual_income: annual_income !== '' && annual_income !== null && annual_income !== undefined ? Number(annual_income) : null,
        caste_category: caste_category || null,
        disability_status: Boolean(disability_status),
        marital_status: marital_status || null,
        state: state || 'Maharashtra',
        district: district || null
      })
      .select()
      .single();

    if (error) return res.status(400).json({ error: error.message });
    return res.status(201).json({ member: data });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function updateFamilyMember(req, res) {
  try {
    const { id } = req.params;
    const updates = { ...req.body };
    delete updates.id;
    delete updates.user_id;

    if (updates.annual_income === '' || updates.annual_income === undefined) {
      updates.annual_income = null;
    } else if (updates.annual_income !== null) {
      updates.annual_income = Number(updates.annual_income);
    }

    const { data, error } = await req.supabase
      .from('family_members')
      .update(updates)
      .eq('id', id)
      .eq('user_id', req.user.id)
      .select()
      .single();

    if (error) return res.status(400).json({ error: error.message });
    return res.json({ member: data });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function deleteFamilyMember(req, res) {
  try {
    const { id } = req.params;
    const { error } = await req.supabase
      .from('family_members')
      .delete()
      .eq('id', id)
      .eq('user_id', req.user.id);
    if (error) return res.status(400).json({ error: error.message });
    return res.json({ deleted: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
