import React, { useEffect, useState } from 'react';
import { GitCompare, Trash2, ExternalLink } from 'lucide-react';
import { apiRequest } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';

export default function CompareSchemesPage() {
  const { lang, t } = useLanguage();
  const { addToast } = useToast();

  const [allSchemes, setAllSchemes] = useState([]);
  const [selectedIds, setSelectedIds] = useState(() =>
    JSON.parse(localStorage.getItem('ys_compare_ids') || '[]').map(String)
  );
  const [compared, setCompared] = useState([]);
  const [pickId, setPickId] = useState('');

  useEffect(() => {
    apiRequest(`/schemes?lang=${lang}&limit=100`)
      .then((d) => setAllSchemes(d.items || []))
      .catch(() => {});
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('ys_compare_ids', JSON.stringify(selectedIds));
    if (selectedIds.length >= 2) {
      apiRequest('/schemes/compare', {
        method: 'POST',
        body: { scheme_ids: selectedIds, lang }
      })
        .then((d) => setCompared(d.schemes || []))
        .catch(() => {});
    } else {
      setCompared(allSchemes.filter((s) => selectedIds.includes(String(s.id))));
    }
  }, [selectedIds, lang, allSchemes.length]);

  const handleAdd = () => {
    if (!pickId) return;
    if (selectedIds.includes(pickId)) return addToast('Already selected.', 'info');
    if (selectedIds.length >= 4) return addToast('Maximum 4 schemes can be compared at once.', 'info');
    setSelectedIds((prev) => [...prev, pickId]);
    setPickId('');
  };

  const rows = [
    { label: 'Government Level', get: (s) => s.gov_level },
    { label: 'Department', get: (s) => s.department },
    { label: t('schemes.purpose'), get: (s) => s.localized?.purpose },
    { label: t('schemes.mainBenefits'), get: (s) => s.localized?.benefits_summary },
    { label: t('schemes.eligibilityCriteria'), get: (s) => s.localized?.eligibility_summary },
    {
      label: t('schemes.ageCriteria'),
      get: (s) => (s.min_age !== null || s.max_age !== null ? `${s.min_age ?? 0} – ${s.max_age ?? 'No Max'} yrs` : 'All Ages')
    },
    {
      label: t('schemes.incomeCriteria'),
      get: (s) => (s.income_limit ? `Rs. ${Number(s.income_limit).toLocaleString('en-IN')}` : t('common.noLimit'))
    },
    {
      label: t('schemes.requiredDocs'),
      get: (s) => (s.scheme_required_documents || []).map((d) => d.doc_type).join(', ')
    },
    { label: t('schemes.applicationProcedure'), get: (s) => s.localized?.application_procedure },
    { label: t('schemes.deadlines'), get: (s) => s.application_deadline }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold flex items-center gap-2">
          <GitCompare className="w-6 h-6 text-brand-600" /> {t('compare.title')}
        </h1>
        <p className="text-sm text-slate-500">{t('compare.subtitle')}</p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 flex flex-wrap gap-2 items-center">
        <select
          value={pickId}
          onChange={(e) => setPickId(e.target.value)}
          className="flex-1 min-w-[220px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
        >
          <option value="">-- Select a scheme --</option>
          {allSchemes.map((s) => (
            <option key={s.id} value={s.id}>
              {s.localized?.scheme_name} ({s.gov_level})
            </option>
          ))}
        </select>
        <button
          onClick={handleAdd}
          className="px-4 py-2 rounded-xl bg-brand-600 text-white text-sm font-semibold"
        >
          {t('compare.addScheme')}
        </button>
        {selectedIds.length > 0 && (
          <button
            onClick={() => setSelectedIds([])}
            className="px-3 py-2 rounded-xl border border-red-200 text-red-600 text-sm font-semibold flex items-center gap-1"
          >
            <Trash2 className="w-4 h-4" /> {t('compare.clearAll')}
          </button>
        )}
      </div>

      {compared.length < 2 ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500">
          Select at least 2 schemes above (or click Compare on any scheme card) to view a side-by-side comparison.
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-x-auto shadow-sm">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800">
                <th className="p-4 w-44 font-bold text-slate-600 dark:text-slate-300">Parameter</th>
                {compared.map((s) => (
                  <th key={s.id} className="p-4 min-w-[240px] align-top">
                    <div className="flex justify-between items-start gap-2">
                      <span className="font-bold text-brand-700 dark:text-blue-300">{s.localized?.scheme_name}</span>
                      <button
                        onClick={() => setSelectedIds((p) => p.filter((x) => x !== String(s.id)))}
                        className="text-xs text-red-500 hover:underline shrink-0"
                      >
                        Remove
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {rows.map((row) => {
                const vals = compared.map((s) => row.get(s) || '—');
                const hasDifference = new Set(vals).size > 1;
                return (
                  <tr key={row.label} className={hasDifference ? 'bg-blue-50/20 dark:bg-blue-950/10' : ''}>
                    <td className="p-4 font-semibold text-xs text-slate-500 uppercase align-top">
                      {row.label}
                    </td>
                    {compared.map((s, idx) => (
                      <td key={s.id} className="p-4 text-xs leading-relaxed align-top">
                        {vals[idx]}
                      </td>
                    ))}
                  </tr>
                );
              })}
              <tr>
                <td className="p-4 font-semibold text-xs text-slate-500 uppercase">Official Portal</td>
                {compared.map((s) => (
                  <td key={s.id} className="p-4">
                    <a
                      href={s.official_apply_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold"
                    >
                      {t('schemes.applyNow')} <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
