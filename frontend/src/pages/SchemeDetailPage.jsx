import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ExternalLink, Bookmark, GitCompare, CheckCircle2, FileText,
  Calendar, Globe, AlertTriangle, ArrowLeft
} from 'lucide-react';
import { apiRequest } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function SchemeDetailPage() {
  const { id } = useParams();
  const { lang, t } = useLanguage();
  const { user } = useAuth();
  const { addToast } = useToast();

  const [detailLang, setDetailLang] = useState(lang);
  const [scheme, setScheme] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reportText, setReportText] = useState('');
  const [showReport, setShowReport] = useState(false);

  useEffect(() => {
    setDetailLang(lang);
  }, [lang]);

  useEffect(() => {
    setLoading(true);
    apiRequest(`/schemes/${id}?lang=${detailLang}`)
      .then((d) => setScheme(d))
      .catch((err) => addToast(err.message, 'error'))
      .finally(() => setLoading(false));
  }, [id, detailLang]);

  const handleSave = async () => {
    if (!user) return addToast('Please login to save this scheme.', 'info');
    try {
      const res = await apiRequest('/saved-schemes/toggle', {
        method: 'POST',
        body: { scheme_id: scheme.id }
      });
      addToast(res.saved ? 'Scheme saved!' : 'Removed from saved schemes.', 'success');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleCompare = () => {
    const existing = JSON.parse(localStorage.getItem('ys_compare_ids') || '[]');
    if (!existing.includes(scheme.id)) {
      localStorage.setItem('ys_compare_ids', JSON.stringify([...existing, scheme.id].slice(-4)));
    }
    addToast('Added to Scheme Comparison.', 'success');
  };

  const handleReportSubmit = async (e) => {
    e.preventDefault();
    if (!user) return addToast('Please login to report an issue.', 'info');
    try {
      await apiRequest('/schemes/report', {
        method: 'POST',
        body: { scheme_id: scheme.id, report_type: 'incorrect_info', message: reportText }
      });
      setReportText('');
      setShowReport(false);
      addToast('Report submitted for admin verification.', 'success');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 animate-pulse space-y-4">
        <div className="h-8 w-2/3 bg-slate-200 dark:bg-slate-800 rounded" />
        <div className="h-4 w-1/2 bg-slate-200 dark:bg-slate-800 rounded" />
        <div className="h-32 w-full bg-slate-200 dark:bg-slate-800 rounded" />
      </div>
    );
  }

  if (!scheme) {
    return <div className="p-8 text-center">Scheme not found.</div>;
  }

  const tr = scheme.translations_map?.[detailLang] || scheme.localized || {};

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to="/schemes" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to All Schemes
        </Link>

        {/* Per-Scheme Language Selector */}
        <div className="flex items-center gap-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-1 text-xs font-semibold">
          <Globe className="w-3.5 h-3.5 ml-1.5 text-brand-600" />
          {[
            { code: 'en', label: 'English' },
            { code: 'mr', label: 'मराठी' },
            { code: 'hi', label: 'हिंदी' }
          ].map((l) => (
            <button
              key={l.code}
              onClick={() => setDetailLang(l.code)}
              className={`px-2.5 py-1 rounded-lg ${
                detailLang === l.code ? 'bg-brand-600 text-white' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Header Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-brand-700 dark:bg-blue-950 dark:text-blue-300">
            {scheme.gov_level}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            {scheme.category}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            {scheme.scheme_code} • Status: {scheme.status}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold">{tr.scheme_name}</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{scheme.department}</p>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            to="/eligible"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm"
          >
            <CheckCircle2 className="w-4 h-4" /> {t('schemes.checkEligibility')}
          </Link>
          <a
            href={scheme.official_apply_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm"
          >
            {t('schemes.applyNow')} <ExternalLink className="w-4 h-4" />
          </a>
          <button
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <Bookmark className="w-4 h-4" /> {t('schemes.saveScheme')}
          </button>
          <button
            onClick={handleCompare}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <GitCompare className="w-4 h-4" /> {t('schemes.compare')}
          </button>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-3">
            <h2 className="text-lg font-bold">{t('schemes.purpose')}</h2>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{tr.purpose}</p>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{tr.description}</p>
          </section>

          <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-3">
            <h2 className="text-lg font-bold">{t('schemes.mainBenefits')}</h2>
            <p className="text-sm text-emerald-800 dark:text-emerald-300 font-medium bg-emerald-50 dark:bg-emerald-950/30 p-4 rounded-xl">
              {tr.benefits_summary}
            </p>
          </section>

          <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-3">
            <h2 className="text-lg font-bold">{t('schemes.eligibilityCriteria')}</h2>
            <p className="text-sm text-slate-700 dark:text-slate-300">{tr.eligibility_summary}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                <strong>{t('schemes.ageCriteria')}:</strong>{' '}
                {scheme.min_age !== null || scheme.max_age !== null
                  ? `${scheme.min_age ?? 0} – ${scheme.max_age ?? 'No Max'} yrs`
                  : 'All Ages'}
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                <strong>{t('schemes.incomeCriteria')}:</strong>{' '}
                {scheme.income_limit ? `Up to Rs. ${Number(scheme.income_limit).toLocaleString('en-IN')}/yr` : t('common.noLimit')}
              </div>
            </div>
          </section>

          <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-3">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <FileText className="w-5 h-5 text-brand-600" /> {t('schemes.requiredDocs')}
            </h2>
            <div className="space-y-2.5">
              {(scheme.scheme_required_documents || []).map((doc) => {
                const desc =
                  detailLang === 'mr' ? doc.description_mr : detailLang === 'hi' ? doc.description_hi : doc.description_en;
                return (
                  <div key={doc.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                    <div className="font-semibold text-sm">{doc.doc_type}</div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{desc}</div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-3">
            <h2 className="text-lg font-bold">{t('schemes.applicationProcedure')}</h2>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{tr.application_procedure}</p>
          </section>
        </div>

        {/* Right Metadata Sidebar */}
        <div className="space-y-5">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
            <div>
              <div className="text-xs font-semibold text-slate-500 uppercase">{t('schemes.whoCanBenefit')}</div>
              <div className="text-sm font-medium mt-1">{tr.target_beneficiary_text}</div>
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-500 uppercase">{t('schemes.deadlines')}</div>
              <div className="text-sm font-medium mt-1 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-brand-600" /> {scheme.application_deadline || t('common.notAvailable')}
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-500 uppercase">{t('schemes.lastVerified')}</div>
              <div className="text-sm font-medium mt-1">{scheme.last_verified_date}</div>
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-500 uppercase">{t('schemes.officialWebsite')}</div>
              <a
                href={scheme.official_source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-brand-600 hover:underline break-all mt-1 inline-block"
              >
                {scheme.official_source_url}
              </a>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
            <button
              onClick={() => setShowReport((s) => !s)}
              className="flex items-center gap-2 text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline"
            >
              <AlertTriangle className="w-4 h-4" /> {t('schemes.reportIssue')}
            </button>
            {showReport && (
              <form onSubmit={handleReportSubmit} className="mt-3 space-y-2">
                <textarea
                  required
                  rows={3}
                  value={reportText}
                  onChange={(e) => setReportText(e.target.value)}
                  placeholder="Describe what needs correction..."
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
                />
                <button type="submit" className="w-full py-2 rounded-xl bg-amber-600 text-white text-xs font-semibold">
                  Submit Report
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
