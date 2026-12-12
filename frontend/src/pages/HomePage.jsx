import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, CheckCircle2, Sprout, GraduationCap, HeartHandshake,
  Home as HomeIcon, Briefcase, Users, FileScan, Bot, GitCompare, ShieldCheck, Download
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

const CATEGORIES = [
  { key: 'Farmers', icon: Sprout, color: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300' },
  { key: 'Scholarships', icon: GraduationCap, color: 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300' },
  { key: 'Women', icon: HeartHandshake, color: 'bg-pink-50 text-pink-700 dark:bg-pink-950/50 dark:text-pink-300' },
  { key: 'Housing', icon: HomeIcon, color: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300' },
  { key: 'Employment', icon: Briefcase, color: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300' },
  { key: 'Senior Citizens', icon: Users, color: 'bg-purple-50 text-purple-700 dark:bg-purple-950/50 dark:text-purple-300' }
];

export default function HomePage() {
  const { t } = useLanguage();
  const { user, profile } = useAuth();

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-800 to-slate-900 text-white p-6 sm:p-10 shadow-xl">
        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-blue-100 text-xs font-semibold backdrop-blur">
            <ShieldCheck className="w-3.5 h-3.5" />
            {t('home.heroBadge')}
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
            {user && profile?.full_name ? `${profile.full_name} — ` : ''}
            {t('home.heroTitle')}
          </h1>
          <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
            {t('home.heroSubtitle')}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/schemes"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-brand-800 font-bold text-sm hover:bg-blue-50 transition shadow"
            >
              {t('home.exploreBtn')} <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/eligible"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600/80 hover:bg-brand-500 border border-white/25 text-white font-semibold text-sm transition"
            >
              <CheckCircle2 className="w-4 h-4" /> {t('home.checkEligBtn')}
            </Link>
            <Link
              to="/assistant"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900/50 hover:bg-slate-900/80 border border-white/20 text-white font-semibold text-sm transition"
            >
              <Bot className="w-4 h-4" /> {t('home.askAiBtn')}
            </Link>
          </div>
        </div>

        {/* Stat Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8 pt-6 border-t border-white/15">
          <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
            <div className="text-2xl font-extrabold">54+</div>
            <div className="text-xs text-blue-100">{t('home.quickStatsSchemes')}</div>
          </div>
          <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
            <div className="text-2xl font-extrabold">EN / मराठी / हिंदी</div>
            <div className="text-xs text-blue-100">{t('home.quickStatsLangs')}</div>
          </div>
          <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
            <div className="text-2xl font-extrabold">DT + RF</div>
            <div className="text-xs text-blue-100">{t('home.quickStatsEngine')}</div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section>
        <h2 className="text-lg sm:text-xl font-bold mb-4">{t('home.categoriesTitle')}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.key}
                to={`/schemes?category=${encodeURIComponent(cat.key)}`}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 flex flex-col items-center text-center hover:border-brand-500 hover:shadow-md transition"
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-2.5 ${cat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-sm font-semibold">{cat.key}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Quick Welfare Modules */}
      <section>
        <h2 className="text-lg sm:text-xl font-bold mb-4">{t('home.recentActivity')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/family"
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 hover:shadow-md transition space-y-2"
          >
            <Users className="w-7 h-7 text-brand-600" />
            <h3 className="font-bold">{t('nav.familyWelfare')}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Evaluate separate eligibility for parents, spouse, and children.
            </p>
          </Link>

          <Link
            to="/documents"
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 hover:shadow-md transition space-y-2"
          >
            <FileScan className="w-7 h-7 text-emerald-600" />
            <h3 className="font-bold">{t('nav.documents')}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              OpenCV + Tesseract OCR scan, mismatch detection, and PDF checklists.
            </p>
          </Link>

          <Link
            to="/compare"
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 hover:shadow-md transition space-y-2"
          >
            <GitCompare className="w-7 h-7 text-indigo-600" />
            <h3 className="font-bold">{t('nav.comparison')}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Compare benefits, income caps, age criteria, and documents side-by-side.
            </p>
          </Link>

          <Link
            to="/ml-insights"
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 hover:shadow-md transition space-y-2"
          >
            <CheckCircle2 className="w-7 h-7 text-amber-600" />
            <h3 className="font-bold">{t('eligibility.mlInsightsLink')}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Inspect Decision Tree vs Random Forest precision, recall, F1 & feature importance.
            </p>
          </Link>
        </div>
      </section>

      <section className="rounded-3xl border border-brand-200 dark:border-brand-800 bg-gradient-to-br from-brand-50 to-white dark:from-slate-900 dark:to-slate-950 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 dark:text-brand-300">
              <Download className="h-4 w-4" aria-hidden="true" />
              {t('home.androidAppLabel')}
            </span>
            <h2 className="mt-2 text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {t('home.androidAppTitle')}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {t('home.androidAppSubtitle')}
            </p>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              {t('home.androidAppNote')}
            </p>
          </div>
          <a
            href="/yojana-setu.apk"
            download="yojana-setu.apk"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-700 px-5 py-3 text-sm font-bold text-white shadow transition hover:bg-brand-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            {t('home.downloadApk')}
          </a>
        </div>
      </section>
    </div>
  );
}
