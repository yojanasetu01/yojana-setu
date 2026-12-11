import axios from 'axios';
import { evaluateSchemeEligibility, normalizeApplicantProfile } from '../services/eligibilityEngine.js';
import { fetchAllSchemesFromDb, formatSchemeForLang } from '../services/schemeDataService.js';

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:8000';

export async function runEligibilityAnalysis(req, res) {
  try {
    const {
      family_member_id = null,
      profile_override = null,
      lang = 'en',
      model_choice = 'random_forest',
      interest = ''
    } = req.body || {};

    let targetProfile = req.profile;

    if (family_member_id) {
      const { data: member, error: mErr } = await req.supabase
        .from('family_members')
        .select('*')
        .eq('id', family_member_id)
        .eq('user_id', req.user.id)
        .single();
      if (mErr || !member) {
        return res.status(404).json({ error: 'Family member not found or access denied.' });
      }
      targetProfile = member;
    }

    if (profile_override && typeof profile_override === 'object') {
      targetProfile = { ...targetProfile, ...profile_override };
    }

    const allSchemes = await fetchAllSchemesFromDb();
    const activeSchemes = allSchemes.filter((s) => s.status === 'Active' || s.status === 'Verification Required');

    const eligibleList = [];
    const notEligibleList = [];
    const needMoreInfoList = [];

    for (const scheme of activeSchemes) {
      const formatted = formatSchemeForLang(scheme, lang);
      const evaluation = evaluateSchemeEligibility(targetProfile, scheme, lang);
      const item = {
        scheme: formatted,
        evaluation
      };
      if (evaluation.status === 'ELIGIBLE') {
        eligibleList.push(item);
      } else if (evaluation.status === 'NOT_ELIGIBLE') {
        notEligibleList.push(item);
      } else {
        needMoreInfoList.push(item);
      }
    }

    // Stage 2: ML Relevance Ranking ONLY on ELIGIBLE schemes
    let mlStatus = 'connected';
    let mlRankMap = {};
    if (eligibleList.length > 0) {
      const norm = normalizeApplicantProfile(targetProfile);
      const mlCitizen = {
        age: norm.age ?? 30,
        annual_income: norm.annual_family_income ?? 0,
        gender: norm.gender || 'Male',
        caste_category: norm.caste_category || 'General',
        occupation: norm.occupation || 'All',
        education_level: norm.education || '10th Pass',
        residence_type: norm.district && ['Mumbai', 'Pune', 'Nagpur', 'Thane'].includes(norm.district) ? 'Urban' : 'Rural',
        disability_status: Boolean(norm.disability_status),
        interest: interest || ''
      };

      try {
        const mlRes = await axios.post(
          `${ML_SERVICE_URL}/ml/rank`,
          {
            citizen_profile: mlCitizen,
            eligible_schemes: eligibleList.map((e) => e.scheme),
            model_choice
          },
          { timeout: 6000 }
        );
        for (const r of mlRes.data?.ranked_schemes || []) {
          mlRankMap[r.scheme_id || r.scheme_code] = r;
        }
      } catch {
        mlStatus = 'ml_service_unavailable_using_rule_order';
      }
    }

    const rankedEligible = eligibleList
      .map((item) => {
        const ml = mlRankMap[item.scheme.id] || mlRankMap[item.scheme.scheme_code] || {
          ml_relevance_score: 0.5,
          ml_relevance_percent: 50.0,
          model_used: 'RuleOrderFallback',
          reasons: ['Passed all mandatory rule-based eligibility conditions']
        };
        return { ...item, ml_ranking: ml };
      })
      .sort((a, b) => b.ml_ranking.ml_relevance_score - a.ml_ranking.ml_relevance_score);

    // Persist summary snapshot in Supabase (clear prior evaluation for same member/self to keep history clean)
    if (req.supabase) {
      let delQuery = req.supabase.from('eligibility_results').delete().eq('user_id', req.user.id);
      delQuery = family_member_id
        ? delQuery.eq('family_member_id', family_member_id)
        : delQuery.is('family_member_id', null);
      await delQuery;

      const allEvaluations = [...rankedEligible, ...needMoreInfoList, ...notEligibleList];
      const rows = allEvaluations.map((e) => ({
        user_id: req.user.id,
        family_member_id: family_member_id || null,
        scheme_id: e.scheme.id,
        status: e.evaluation.status,
        satisfied_conditions: e.evaluation.satisfied_conditions,
        failed_conditions: e.evaluation.failed_conditions,
        missing_fields: e.evaluation.missing_fields,
        evaluation_log: e.evaluation.evaluation_log
      }));
      if (rows.length > 0) {
        await req.supabase.from('eligibility_results').insert(rows);
      }

      let delRec = req.supabase.from('scheme_recommendations').delete().eq('user_id', req.user.id);
      delRec = family_member_id
        ? delRec.eq('family_member_id', family_member_id)
        : delRec.is('family_member_id', null);
      await delRec;

      const recRows = rankedEligible.map((e) => ({
        user_id: req.user.id,
        family_member_id: family_member_id || null,
        scheme_id: e.scheme.id,
        ml_relevance_score: e.ml_ranking.ml_relevance_score,
        model_used: e.ml_ranking.model_used,
        reasons: e.ml_ranking.reasons
      }));
      if (recRows.length > 0) {
        await req.supabase.from('scheme_recommendations').insert(recRows);
      }
    }

    return res.json({
      applicant_name: targetProfile.full_name,
      family_member_id,
      ml_status: mlStatus,
      counts: {
        eligible: rankedEligible.length,
        need_more_info: needMoreInfoList.length,
        not_eligible: notEligibleList.length
      },
      eligible: rankedEligible,
      need_more_info: needMoreInfoList,
      not_eligible: notEligibleList
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function getEligibilityHistory(req, res) {
  try {
    const { data, error } = await req.supabase
      .from('eligibility_results')
      .select('*, schemes(scheme_code, category, gov_level, scheme_translations(language, scheme_name)), family_members(full_name, relationship)')
      .eq('user_id', req.user.id)
      .order('evaluated_at', { ascending: false })
      .limit(100);
    if (error) return res.status(400).json({ error: error.message });
    return res.json({ history: data || [] });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

export async function getMlMetrics(req, res) {
  try {
    const response = await axios.get(`${ML_SERVICE_URL}/ml/metrics`, { timeout: 5000 });
    return res.json(response.data);
  } catch (err) {
    return res.status(503).json({
      error: 'ML evaluation service is currently unavailable. Start the Python ml-service on port 8000.'
    });
  }
}
