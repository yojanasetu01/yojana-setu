import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, AlertCircle, XCircle, Sparkles, ExternalLink, RefreshCw, BarChart3 } from 'lucide-react';
import { apiRequest } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';

export default function EligibleSchemesPage() {
  const { lang, t } = useLanguage();
  const { addToast } = useToast();

  const [tab, setTab] = useState('eligible');
  const [modelChoice, setModelChoice] = useState('random_forest');
  const [interest, setInterest] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const runCheck = async () => {
    setLoading(true);
    try {
      const data = await apiRequest('/eligibility/evaluate', {
        method: 'POST',
        body: { lang, model_choice: modelChoice, interest }
      });
      setResult(data);
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runCheck();
  }, [lang, modelChoice]);

  const activeList =
    tab === 'eligible'
      ? result?.eligible || []
      : tab === 'need_info'
        ? result?.need_more_info || []
        : result?.not_eligible || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold">{t('eligibility.title')}</h1>
          <p className="text-sm text-slate-500">{t('eligibility.subtitle')}</p>
        </div>
        <Link
          to="/ml-insights"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-xs font-bold"
        >
          <BarChart3 className="w-4 h-4" /> {t('eligibility.mlInsightsLink')}
        </Link>
      </div>

      {/* Controls */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold">{t('eligibility.modelSelect')}:</label>
          <select
            value={modelChoice}
            onChange={(e) => setModelChoice(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold"
          >
            <option value="random_forest">Random Forest Classifier</option>
            <option value="decision_tree">Decision Tree Classifier</option>
          </select>
        </div>

        <select
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
          className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold"
        >
          <option value="">All Priority Interests</option>
          <option value="Scholarships">Scholarships</option>
          <option value="Farmers">Farmers</option>
          <option value="Women">Women</option>
          <option value="Housing">Housing</option>
          <option value="Health">Health</option>
          <option value="Employment">Employment</option>
        </select>

        <button
          onClick={runCheck}
          disabled={loading}
          className="ml-auto inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          {t('eligibility.runCheck')}
        </button>
      </div>

      {/* Status Tabs */}
      {result && (
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => setTab('eligible')}
            className={`p-4 rounded-2xl border text-left transition ${
              tab === 'eligible'
                ? 'bg-emerald-50 border-emerald-400 dark:bg-emerald-950/40 dark:border-emerald-700'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
            }`}
          >
            <div className="flex items-center justify-between">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span className="text-xl font-extrabold">{result.counts.eligible}</span>
            </div>
            <div className="text-xs font-bold mt-1">{t('eligibility.eligibleTab')}</div>
          </button>

          <button
            onClick={() => setTab('need_info')}
            className={`p-4 rounded-2xl border text-left transition ${
              tab === 'need_info'
                ? 'bg-amber-50 border-amber-400 dark:bg-amber-950/40 dark:border-amber-700'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
            }`}
          >
            <div className="flex items-center justify-between">
              <AlertCircle className="w-5 h-5 text-amber-600" />
              <span className="text-xl font-extrabold">{result.counts.need_more_info}</span>
            </div>
            <div className="text-xs font-bold mt-1">{t('eligibility.needInfoTab')}</div>
          </button>

          <button
            onClick={() => setTab('not_eligible')}
            className={`p-4 rounded-2xl border text-left transition ${
              tab === 'not_eligible'
                ? 'bg-red-50 border-red-400 dark:bg-red-950/40 dark:border-red-700'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
            }`}
          >
            <div className="flex items-center justify-between">
              <XCircle className="w-5 h-5 text-red-600" />
              <span className="text-xl font-extrabold">{result.counts.not_eligible}</span>
            </div>
            <div className="text-xs font-bold mt-1">{t('eligibility.notEligibleTab')}</div>
          </button>
        </div>
      )}

      {/* Result Cards */}
      <div className="space-y-4">
        {activeList.map((item) => {
          const s = item.scheme;
          const ev = item.evaluation;
          const ml = item.ml_ranking;
          return (
            <div
              key={s.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        ev.status === 'ELIGIBLE'
                          ? 'bg-emerald-100 text-emerald-800'
                          : ev.status === 'NEED_MORE_INFO'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {ev.status === 'ELIGIBLE'
                        ? t('eligibility.statusEligible')
                        : ev.status === 'NEED_MORE_INFO'
                          ? t('eligibility.statusNeedInfo')
                          : t('eligibility.statusNotEligible')}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">{s.category} • {s.gov_level}</span>
                  </div>
                  <h2 className="text-lg font-bold">{s.localized?.scheme_name}</h2>
                </div>

                {ml && (
                  <div className="bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 px-3 py-2 rounded-xl text-right">
                    <div className="text-[10px] font-semibold uppercase text-brand-700 dark:text-blue-300 flex items-center gap-1 justify-end">
                      <Sparkles className="w-3 h-3" /> {t('eligibility.mlScore')}
                    </div>
                    <div className="text-lg font-extrabold text-brand-700 dark:text-blue-300">
                      {ml.ml_relevance_percent}%
                    </div>
                    <div className="text-[10px] text-slate-500">{ml.model_used}</div>
                  </div>
                )}
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300">{s.localized?.benefits_summary}</p>

              {/* Explainability Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                {ev.satisfied_conditions?.length > 0 && (
                  <div className="p-3 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900">
                    <div className="font-bold text-emerald-800 dark:text-emerald-300 mb-1">{t('eligibility.satisfied')}</div>
                    <ul className="list-disc pl-4 space-y-0.5">
                      {ev.satisfied_conditions.map((c, i) => <li key={i}>{c}</li>)}
                    </ul>
                  </div>
                )}
                {ev.failed_conditions?.length > 0 && (
                  <div className="p-3 rounded-xl bg-red-50/70 dark:bg-red-950/20 border border-red-100 dark:border-red-900">
                    <div className="font-bold text-red-800 dark:text-red-300 mb-1">{t('eligibility.failed')}</div>
                    <ul className="list-disc pl-4 space-y-0.5">
                      {ev.failed_conditions.map((c, i) => <li key={i}>{c}</li>)}
                    </ul>
                  </div>
                )}
                {ev.missing_fields?.length > 0 && (
                  <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900">
                    <div className="font-bold text-amber-800 dark:text-amber-300 mb-1">{t('eligibility.missing')}</div>
                    <p>{ev.missing_fields.join(', ')}</p>
                  </div>
                )}
                {ml?.reasons?.length > 0 && (
                  <div className="p-3 rounded-xl bg-blue-50/60 dark:bg-slate-800 border border-blue-100 dark:border-slate-700">
                    <div className="font-bold text-brand-700 dark:text-blue-300 mb-1">{t('eligibility.reasons')}</div>
                    <ul className="list-disc pl-4 space-y-0.5">
                      {ml.reasons.map((r, i) => <li key={i}>{r}</li>)}
                    </ul>
                  </div>
                )}
              </div>

              <div className="text-xs text-slate-500">
                <strong>{t('eligibility.nextAction')}: </strong>{ev.recommended_next_action}
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <Link
                  to={`/schemes/${s.id}`}
                  className="px-3.5 py-1.5 rounded-xl bg-brand-600 text-white text-xs font-semibold"
                >
                  {t('schemes.viewDetails')}
                </Link>
                {ev.status === 'NEED_MORE_INFO' && (
                  <Link
                    to="/profile"
                    className="px-3.5 py-1.5 rounded-xl bg-amber-600 text-white text-xs font-semibold"
                  >
                    Complete My Profile
                  </Link>
                )}
                <a
                  href={s.official_apply_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold"
                >
                  {t('schemes.applyNow')} <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
