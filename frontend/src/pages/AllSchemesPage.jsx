import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Bookmark, GitCompare, ExternalLink, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import { apiRequest } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { SkeletonCard } from '../components/common/SkeletonCard';

export default function AllSchemesPage() {
  const { lang, t } = useLanguage();
  const { user } = useAuth();
  const { addToast } = useToast();
  const [searchParams] = useSearchParams();

  const [schemes, setSchemes] = useState([]);
  const [facets, setFacets] = useState({ categories: [], departments: [] });
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [savedIds, setSavedIds] = useState(new Set());

  const [search, setSearch] = useState('');
  const [govLevel, setGovLevel] = useState('');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [department, setDepartment] = useState('');
  const [beneficiary, setBeneficiary] = useState('');
  const [stateFilter, setStateFilter] = useState('');
  const [sort, setSort] = useState('name');
  const [page, setPage] = useState(1);

  const loadSchemes = async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams({
        lang,
        search,
        gov_level: govLevel,
        category,
        department,
        beneficiary,
        state: stateFilter,
        sort,
        page: String(page),
        limit: '12'
      });
      const data = await apiRequest(`/schemes?${qs.toString()}`);
      setSchemes(data.items || []);
      setPagination(data.pagination || { page: 1, totalPages: 1, total: 0 });
      if (data.facets) setFacets(data.facets);
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSchemes();
  }, [lang, govLevel, category, department, stateFilter, sort, page]);

  useEffect(() => {
    if (user) {
      apiRequest('/saved-schemes')
        .then((d) => setSavedIds(new Set((d.saved || []).map((s) => s.scheme_id))))
        .catch(() => {});
    }
  }, [user]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    loadSchemes();
  };

  const handleToggleSave = async (schemeId) => {
    if (!user) {
      addToast('Please login to save schemes.', 'info');
      return;
    }
    try {
      const res = await apiRequest('/saved-schemes/toggle', {
        method: 'POST',
        body: { scheme_id: schemeId }
      });
      setSavedIds((prev) => {
        const next = new Set(prev);
        if (res.saved) next.add(schemeId);
        else next.delete(schemeId);
        return next;
      });
      addToast(res.saved ? 'Scheme saved!' : 'Removed from saved schemes.', 'success');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const addToCompare = (schemeId) => {
    const existing = JSON.parse(localStorage.getItem('ys_compare_ids') || '[]');
    if (!existing.includes(schemeId)) {
      const updated = [...existing, schemeId].slice(-4);
      localStorage.setItem('ys_compare_ids', JSON.stringify(updated));
      addToast('Added to Scheme Comparison.', 'success');
    } else {
      addToast('Scheme is already in Comparison.', 'info');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-extrabold">{t('schemes.title')}</h1>
          <p className="text-sm text-slate-500">
            {pagination.total} verified government welfare schemes loaded from Supabase
          </p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-3 shadow-sm">
        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('schemes.searchPlaceholder')}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold"
          >
            <Filter className="w-4 h-4 sm:hidden" />
            <span className="hidden sm:inline">Search</span>
          </button>
        </form>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          <select
            value={govLevel}
            onChange={(e) => { setGovLevel(e.target.value); setPage(1); }}
            className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium"
          >
            <option value="">{t('schemes.allLevels')}</option>
            <option value="Maharashtra">Maharashtra Government</option>
            <option value="Central">Central Government</option>
          </select>

          <select
            value={category}
            onChange={(e) => { setCategory(e.target.value); setPage(1); }}
            className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium"
          >
            <option value="">{t('schemes.allCategories')}</option>
            {facets.categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select
            value={department}
            onChange={(e) => { setDepartment(e.target.value); setPage(1); }}
            className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium"
          >
            <option value="">All Departments</option>
            {facets.departments.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>

          <input
            type="text"
            value={beneficiary}
            onChange={(e) => setBeneficiary(e.target.value)}
            onBlur={() => { setPage(1); loadSchemes(); }}
            placeholder="Target Beneficiary (e.g. Student)"
            className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs"
          />

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium"
          >
            <option value="name">{t('schemes.sortName')}</option>
            <option value="verified">{t('schemes.sortVerified')}</option>
          </select>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={stateFilter === 'Maharashtra'}
                onChange={(e) => { setStateFilter(e.target.checked ? 'Maharashtra' : ''); setPage(1); }}
                className="rounded text-brand-600"
              />
              Applicable in Maharashtra
            </label>
          </div>
          {(search || govLevel || category || department || beneficiary || stateFilter) && (
            <button
              onClick={() => {
                setSearch(''); setGovLevel(''); setCategory(''); setDepartment(''); setBeneficiary(''); setStateFilter(''); setPage(1);
              }}
              className="text-brand-600 font-semibold hover:underline"
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {loading ? (
        <SkeletonCard count={6} />
      ) : schemes.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-10 text-center text-slate-500">
          {t('schemes.noResults')}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {schemes.map((s) => {
            const isSaved = savedIds.has(s.id);
            return (
              <div
                key={s.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-brand-700 dark:bg-blue-950 dark:text-blue-300">
                      {s.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {s.gov_level}
                    </span>
                  </div>

                  <h2 className="text-base font-bold leading-snug line-clamp-2">
                    {s.localized?.scheme_name}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                    {s.department}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                    {s.localized?.purpose}
                  </p>

                  <div className="p-2.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900 text-xs">
                    <strong className="text-emerald-800 dark:text-emerald-300">Key Benefit: </strong>
                    <span className="text-slate-700 dark:text-slate-300 line-clamp-2">
                      {s.localized?.benefits_summary}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-500 line-clamp-2">
                    <strong>Eligibility: </strong>{s.localized?.eligibility_summary}
                  </p>
                </div>

                <div className="pt-4 mt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                  <Link
                    to={`/schemes/${s.id}`}
                    className="flex-1 text-center py-2 px-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold transition"
                  >
                    {t('schemes.viewDetails')}
                  </Link>
                  <button
                    onClick={() => handleToggleSave(s.id)}
                    title={t('schemes.saveScheme')}
                    className={`p-2 rounded-xl border transition ${
                      isSaved
                        ? 'bg-amber-50 border-amber-300 text-amber-600'
                        : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:text-brand-600'
                    }`}
                  >
                    <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
                  </button>
                  <button
                    onClick={() => addToCompare(s.id)}
                    title={t('schemes.compare')}
                    className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-brand-600"
                  >
                    <GitCompare className="w-4 h-4" />
                  </button>
                  <a
                    href={s.official_apply_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={t('schemes.applyNow')}
                    className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-emerald-600"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 disabled:opacity-40"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-sm font-semibold">
            Page {pagination.page} of {pagination.totalPages}
          </span>
          <button
            disabled={page >= pagination.totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 disabled:opacity-40"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
