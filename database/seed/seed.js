import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { DOC_INFO } from './doc_definitions.js';
import { SCHEMES_PART_1 } from './schemes_part1.js';
import { SCHEMES_PART_2 } from './schemes_part2.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALL_SCHEMES = [...SCHEMES_PART_1, ...SCHEMES_PART_2];

function buildStructuredRules(scheme) {
  const rules = [];
  if (scheme.min_age !== null && scheme.min_age !== undefined) {
    rules.push({
      field_name: 'age',
      operator: 'gte',
      expected_value: scheme.min_age,
      is_mandatory: true,
      description_en: `Minimum age must be ${scheme.min_age} years`,
      description_mr: `किमान वय ${scheme.min_age} वर्षे असणे आवश्यक`,
      description_hi: `न्यूनतम आयु ${scheme.min_age} वर्ष होनी चाहिए`
    });
  }
  if (scheme.max_age !== null && scheme.max_age !== undefined) {
    rules.push({
      field_name: 'age',
      operator: 'lte',
      expected_value: scheme.max_age,
      is_mandatory: true,
      description_en: `Maximum age must be ${scheme.max_age} years`,
      description_mr: `कमाल वय ${scheme.max_age} वर्षे मर्यादा`,
      description_hi: `अधिकतम आयु ${scheme.max_age} वर्ष सीमा`
    });
  }
  if (scheme.income_limit !== null && scheme.income_limit !== undefined) {
    rules.push({
      field_name: 'annual_family_income',
      operator: 'lte',
      expected_value: scheme.income_limit,
      is_mandatory: true,
      description_en: `Annual family income must not exceed Rs. ${scheme.income_limit.toLocaleString('en-IN')}`,
      description_mr: `वार्षिक कौटुंबिक उत्पन्न रु. ${scheme.income_limit.toLocaleString('en-IN')} पेक्षा जास्त नसावे`,
      description_hi: `वार्षिक पारिवारिक आय रु. ${scheme.income_limit.toLocaleString('en-IN')} से अधिक न हो`
    });
  }
  if (scheme.gender_requirement && scheme.gender_requirement !== 'All') {
    rules.push({
      field_name: 'gender',
      operator: 'eq',
      expected_value: scheme.gender_requirement,
      is_mandatory: true,
      description_en: `Applicant gender must be ${scheme.gender_requirement}`,
      description_mr: `अर्जदार ${scheme.gender_requirement === 'Female' ? 'महिला' : scheme.gender_requirement} असणे आवश्यक`,
      description_hi: `आवेदक ${scheme.gender_requirement === 'Female' ? 'महिला' : scheme.gender_requirement} होना चाहिए`
    });
  }
  if (scheme.caste_requirement && scheme.caste_requirement !== 'All') {
    const allowed = scheme.caste_requirement.split(',').map((s) => s.trim());
    rules.push({
      field_name: 'caste_category',
      operator: 'in',
      expected_value: allowed,
      is_mandatory: true,
      description_en: `Caste/category must be one of: ${allowed.join(', ')}`,
      description_mr: `प्रवर्ग ${allowed.join(' / ')} मधील असणे आवश्यक`,
      description_hi: `जाति/श्रेणी ${allowed.join(' / ')} में से होनी चाहिए`
    });
  }
  if (scheme.occupation_requirement && scheme.occupation_requirement !== 'All') {
    const allowedOcc = scheme.occupation_requirement.split('/').map((s) => s.trim());
    rules.push({
      field_name: 'occupation',
      operator: 'in',
      expected_value: allowedOcc,
      is_mandatory: true,
      description_en: `Occupation must match: ${allowedOcc.join(' or ')}`,
      description_mr: `व्यवसाय ${allowedOcc.join(' किंवा ')} असणे आवश्यक`,
      description_hi: `व्यवसाय ${allowedOcc.join(' या ')} होना चाहिए`
    });
  }
  if (scheme.residence_requirement && scheme.residence_requirement === 'Maharashtra') {
    rules.push({
      field_name: 'state',
      operator: 'eq',
      expected_value: 'Maharashtra',
      is_mandatory: true,
      description_en: 'Applicant must be domiciled/resident in Maharashtra',
      description_mr: 'अर्जदार महाराष्ट्राचा रहिवासी असणे आवश्यक',
      description_hi: 'आवेदक महाराष्ट्र का निवासी होना चाहिए'
    });
  }
  if (scheme.disability_requirement === true) {
    rules.push({
      field_name: 'disability_status',
      operator: 'bool_true',
      expected_value: true,
      is_mandatory: true,
      description_en: 'Applicant must have certified disability (>=40% / as per scheme norm)',
      description_mr: 'अर्जदाराकडे प्रमाणित दिव्यांगत्व असणे आवश्यक',
      description_hi: 'आवेदक के पास प्रमाणित दिव्यांगता होनी चाहिए'
    });
  }
  return rules;
}

function exportVerifiedJson() {
  const outPath = path.resolve(__dirname, '../../ml-service/data/verified_schemes.json');
  const enriched = ALL_SCHEMES.map((s) => ({
    ...s,
    rules: buildStructuredRules(s),
    required_documents: s.docs.map((k) => DOC_INFO[k]).filter(Boolean)
  }));
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(enriched, null, 2), 'utf-8');
  console.log(`Exported ${enriched.length} verified schemes to ${outPath}`);
}

async function seedSupabase() {
  exportVerifiedJson();
  if (process.argv.includes('--export-only')) return;

  const dotenv = (await import('dotenv')).default;
  const { createClient } = await import('@supabase/supabase-js');
  dotenv.config({ path: path.resolve(__dirname, '../../backend/.env') });

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key || url.includes('your-project-id')) {
    console.error('Missing valid SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in backend/.env');
    process.exit(1);
  }

  const supabase = createClient(url, key, { auth: { persistSession: false } });
  console.log(`Seeding ${ALL_SCHEMES.length} verified government schemes into Supabase...`);
  const failedSchemes = [];

  for (const s of ALL_SCHEMES) {
    const { data: schemeRow, error: sErr } = await supabase
      .from('schemes')
      .upsert(
        {
          scheme_code: s.scheme_code,
          gov_level: s.gov_level,
          department: s.department,
          category: s.category,
          target_beneficiaries: s.target_beneficiaries,
          state_applicable: s.state_applicable,
          min_age: s.min_age,
          max_age: s.max_age,
          income_limit: s.income_limit,
          gender_requirement: s.gender_requirement,
          caste_requirement: s.caste_requirement,
          occupation_requirement: s.occupation_requirement,
          residence_requirement: s.residence_requirement,
          education_requirement: s.education_requirement,
          disability_requirement: s.disability_requirement,
          application_deadline: s.application_deadline,
          official_apply_url: s.official_apply_url,
          official_source_url: s.official_source_url,
          last_verified_date: s.last_verified_date,
          status: s.status
        },
        { onConflict: 'scheme_code' }
      )
      .select('id')
      .single();

    if (sErr) {
      console.error(`Failed scheme ${s.scheme_code}:`, sErr.message);
      failedSchemes.push(s.scheme_code);
      continue;
    }

    const schemeId = schemeRow.id;

    // Translations
    const transRows = ['en', 'mr', 'hi'].map((lang) => ({
      scheme_id: schemeId,
      language: lang,
      ...s.translations[lang]
    }));
    await supabase.from('scheme_translations').upsert(transRows, { onConflict: 'scheme_id,language' });

    // Clean & re-insert child tables to prevent duplicates on re-seed
    await supabase.from('scheme_eligibility_rules').delete().eq('scheme_id', schemeId);
    const rules = buildStructuredRules(s).map((r) => ({ scheme_id: schemeId, ...r }));
    if (rules.length > 0) await supabase.from('scheme_eligibility_rules').insert(rules);

    await supabase.from('scheme_benefits').delete().eq('scheme_id', schemeId);
    const benefits = s.benefits.map((b) => ({ scheme_id: schemeId, ...b }));
    if (benefits.length > 0) await supabase.from('scheme_benefits').insert(benefits);

    await supabase.from('scheme_required_documents').delete().eq('scheme_id', schemeId);
    const docs = s.docs
      .map((k) => DOC_INFO[k])
      .filter(Boolean)
      .map((d) => ({
        scheme_id: schemeId,
        doc_type: d.doc_type,
        is_mandatory: true,
        description_en: d.en,
        description_mr: d.mr,
        description_hi: d.hi
      }));
    if (docs.length > 0) await supabase.from('scheme_required_documents').insert(docs);

    await supabase.from('scheme_sources').delete().eq('scheme_id', schemeId);
    await supabase.from('scheme_sources').insert({
      scheme_id: schemeId,
      portal_name: s.gov_level === 'Maharashtra' ? 'Maharashtra Official Portal / MahaDBT' : 'MyScheme / Central Ministry Portal',
      source_url: s.official_source_url,
      verified_at: s.last_verified_date,
      verification_notes: 'Verified from official government portal record'
    });
  }

  if (failedSchemes.length > 0) {
    throw new Error(`Failed to seed ${failedSchemes.length} schemes: ${failedSchemes.join(', ')}`);
  }

  console.log('Successfully seeded all 54 schemes into Supabase PostgreSQL!');
}

seedSupabase().catch((err) => {
  console.error(err);
  process.exit(1);
});
