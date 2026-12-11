/**
 * YOJANA SETU - Stage-1 Transparent Rule-Based Eligibility Engine
 *
 * Strictly returns one of three statuses:
 *   1. ELIGIBLE        - All mandatory conditions are satisfied.
 *   2. NOT_ELIGIBLE    - At least one verified mandatory condition failed.
 *   3. NEED_MORE_INFO  - One or more required profile fields are missing/null;
 *                        NEVER assumes missing data means ineligible.
 */

export function calculateAgeFromDob(dob) {
  if (!dob) return null;
  const birth = new Date(dob);
  if (Number.isNaN(birth.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age >= 0 ? age : null;
}

export function normalizeApplicantProfile(rawProfile) {
  const age =
    rawProfile.age !== undefined && rawProfile.age !== null && rawProfile.age !== ''
      ? Number(rawProfile.age)
      : calculateAgeFromDob(rawProfile.date_of_birth);

  const rawIncome = rawProfile.annual_family_income ?? rawProfile.annual_income;
  const annual_family_income =
    rawIncome !== undefined && rawIncome !== null && rawIncome !== '' ? Number(rawIncome) : null;

  return {
    age: Number.isFinite(age) ? age : null,
    gender: rawProfile.gender && rawProfile.gender !== 'Prefer Not to Say' ? rawProfile.gender : null,
    annual_family_income: Number.isFinite(annual_family_income) ? annual_family_income : null,
    state: rawProfile.state || null,
    district: rawProfile.district || null,
    caste_category: rawProfile.caste_category || null,
    occupation: rawProfile.occupation || null,
    education: rawProfile.education || null,
    disability_status:
      rawProfile.disability_status === undefined || rawProfile.disability_status === null
        ? null
        : Boolean(rawProfile.disability_status),
    marital_status: rawProfile.marital_status || null
  };
}

function getLocalizedRuleDesc(rule, lang = 'en') {
  if (lang === 'mr' && rule.description_mr) return rule.description_mr;
  if (lang === 'hi' && rule.description_hi) return rule.description_hi;
  return rule.description_en || `${rule.field_name} ${rule.operator} ${JSON.stringify(rule.expected_value)}`;
}

export function evaluateSchemeEligibility(rawProfile, scheme, lang = 'en') {
  const profile = normalizeApplicantProfile(rawProfile);
  const rules = scheme.scheme_eligibility_rules || scheme.rules || [];

  const satisfied_conditions = [];
  const failed_conditions = [];
  const missing_fields = new Set();
  const evaluation_log = [];

  for (const rule of rules) {
    const field = rule.field_name;
    const val = profile[field];
    const desc = getLocalizedRuleDesc(rule, lang);

    if (val === null || val === undefined || val === '') {
      missing_fields.add(field);
      evaluation_log.push({
        field,
        operator: rule.operator,
        expected: rule.expected_value,
        actual: null,
        result: 'MISSING',
        description: desc
      });
      continue;
    }

    let passed = true;
    const expected = rule.expected_value;

    switch (rule.operator) {
      case 'gte':
        passed = Number(val) >= Number(expected);
        break;
      case 'lte':
        passed = Number(val) <= Number(expected);
        break;
      case 'eq':
        passed = String(val).trim().toLowerCase() === String(expected).trim().toLowerCase();
        break;
      case 'neq':
        passed = String(val).trim().toLowerCase() !== String(expected).trim().toLowerCase();
        break;
      case 'in': {
        const list = Array.isArray(expected) ? expected : [expected];
        const actualLower = String(val).trim().toLowerCase();
        passed = list.some(
          (item) =>
            actualLower === String(item).trim().toLowerCase() ||
            actualLower.includes(String(item).trim().toLowerCase()) ||
            String(item).trim().toLowerCase().includes(actualLower)
        );
        break;
      }
      case 'bool_true':
        passed = Boolean(val) === true;
        break;
      default:
        passed = true;
    }

    evaluation_log.push({
      field,
      operator: rule.operator,
      expected,
      actual: val,
      result: passed ? 'PASS' : 'FAIL',
      description: desc
    });

    if (passed) {
      satisfied_conditions.push(desc);
    } else if (rule.is_mandatory !== false) {
      failed_conditions.push(desc);
    }
  }

  let status = 'ELIGIBLE';
  let rejection_reason = null;
  let recommended_next_action =
    lang === 'mr'
      ? 'सर्व अनिवार्य अटी पूर्ण आहेत. आवश्यक कागदपत्रे तपासा आणि अधिकृत पोर्टलवर अर्ज करा.'
      : lang === 'hi'
        ? 'सभी अनिवार्य शर्तें पूरी हैं। आवश्यक दस्तावेज जांचें और आधिकारिक पोर्टल पर आवेदन करें।'
        : 'All mandatory conditions are satisfied. Review required documents and proceed to the official portal.';

  if (failed_conditions.length > 0) {
    status = 'NOT_ELIGIBLE';
    rejection_reason = failed_conditions.join(' | ');
    recommended_next_action =
      lang === 'mr'
        ? 'अपात्रतेची कारणे तपासा. इतर पात्र योजना पहा किंवा कुटुंबातील इतर सदस्यांसाठी तपासा.'
        : lang === 'hi'
          ? 'अपात्रता के कारणों की समीक्षा करें। अन्य पात्र योजनाएं या परिवार के अन्य सदस्यों के लिए जांचें।'
          : 'Review failed mandatory conditions above and explore other matching schemes.';
  } else if (missing_fields.size > 0) {
    status = 'NEED_MORE_INFO';
    recommended_next_action =
      lang === 'mr'
        ? `अचूक पात्रता तपासणीसाठी कृपया तुमची माहिती पूर्ण करा: ${[...missing_fields].join(', ')}`
        : lang === 'hi'
          ? `सटीक पात्रता जांच के लिए कृपया प्रोफ़ाइल में ये विवरण भरें: ${[...missing_fields].join(', ')}`
          : `Please update missing profile fields to confirm eligibility: ${[...missing_fields].join(', ')}`;
  }

  return {
    scheme_id: scheme.id || null,
    scheme_code: scheme.scheme_code,
    status,
    satisfied_conditions,
    failed_conditions,
    missing_fields: [...missing_fields],
    rejection_reason,
    recommended_next_action,
    documents_required: scheme.scheme_required_documents || scheme.required_documents || [],
    evaluation_log
  };
}
