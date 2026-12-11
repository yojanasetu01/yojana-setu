import React, { useEffect, useState } from 'react';
import { Users, Plus, Trash2, CheckCircle2, Sparkles, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';

const EMPTY_MEMBER = {
  full_name: '',
  relationship: 'Mother',
  date_of_birth: '',
  gender: 'Female',
  education: '',
  occupation: '',
  annual_income: '',
  caste_category: 'General',
  disability_status: false,
  marital_status: 'Married',
  state: 'Maharashtra',
  district: ''
};

export default function FamilyWelfarePage() {
  const { lang, t } = useLanguage();
  const { addToast } = useToast();

  const [members, setMembers] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_MEMBER);
  const [evalResult, setEvalResult] = useState(null);
  const [evaluating, setEvaluating] = useState(false);

  const loadMembers = async () => {
    try {
      const data = await apiRequest('/family');
      setMembers(data.members || []);
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  useEffect(() => {
    loadMembers();
  }, []);

  const handleAddMember = async (e) => {
    e.preventDefault();
    try {
      const res = await apiRequest('/family', { method: 'POST', body: form });
      setMembers((prev) => [...prev, res.member]);
      setForm(EMPTY_MEMBER);
      setShowForm(false);
      addToast('Family member added!', 'success');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleDelete = async (id) => {
    try {
      await apiRequest(`/family/${id}`, { method: 'DELETE' });
      setMembers((prev) => prev.filter((m) => m.id !== id));
      if (selectedId === id) {
        setSelectedId(null);
        setEvalResult(null);
      }
      addToast('Family member removed.', 'info');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleEvaluateMember = async (memberId) => {
    setSelectedId(memberId);
    setEvaluating(true);
    try {
      const res = await apiRequest('/eligibility/evaluate', {
        method: 'POST',
        body: { family_member_id: memberId, lang }
      });
      setEvalResult(res);
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setEvaluating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            <Users className="w-6 h-6 text-brand-600" /> {t('family.title')}
          </h1>
          <p className="text-sm text-slate-500">{t('family.subtitle')}</p>
        </div>
        <button
          onClick={() => setShowForm((s) => !s)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm"
        >
          <Plus className="w-4 h-4" /> {t('family.addMember')}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleAddMember}
          className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 shadow-sm"
        >
          <div>
            <label className="block text-xs font-semibold mb-1">{t('auth.fullName')} *</label>
            <input
              required
              value={form.full_name}
              onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">{t('family.relationship')} *</label>
            <select
              value={form.relationship}
              onChange={(e) => setForm({ ...form, relationship: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            >
              {['Father', 'Mother', 'Husband', 'Wife', 'Son', 'Daughter', 'Other Dependent'].map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Date of Birth</label>
            <input
              type="date"
              value={form.date_of_birth}
              onChange={(e) => setForm({ ...form, date_of_birth: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Gender</label>
            <select
              value={form.gender}
              onChange={(e) => setForm({ ...form, gender: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Occupation</label>
            <select
              value={form.occupation}
              onChange={(e) => setForm({ ...form, occupation: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            >
              <option value="">-- Select --</option>
              <option value="Student">Student</option>
              <option value="Farmer">Farmer</option>
              <option value="Homemaker">Homemaker</option>
              <option value="Self-Employed">Self-Employed</option>
              <option value="Construction Worker">Construction Worker</option>
              <option value="Unemployed">Unemployed</option>
              <option value="Retired">Retired</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Annual Income (Rs.)</label>
            <input
              type="number"
              min="0"
              value={form.annual_income}
              onChange={(e) => setForm({ ...form, annual_income: e.target.value })}
              placeholder="e.g. 120000"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Caste / Category</label>
            <select
              value={form.caste_category}
              onChange={(e) => setForm({ ...form, caste_category: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            >
              <option value="General">General</option>
              <option value="EWS">EWS</option>
              <option value="OBC">OBC</option>
              <option value="SC">SC</option>
              <option value="ST">ST</option>
              <option value="VJNT">VJNT</option>
              <option value="SBC">SBC</option>
              <option value="Minority">Minority</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Education</label>
            <input
              value={form.education}
              onChange={(e) => setForm({ ...form, education: e.target.value })}
              placeholder="e.g. 12th Pass / Diploma"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            />
          </div>
          <div className="flex items-center gap-2 pt-5">
            <input
              id="famDis"
              type="checkbox"
              checked={form.disability_status}
              onChange={(e) => setForm({ ...form, disability_status: e.target.checked })}
            />
            <label htmlFor="famDis" className="text-xs font-semibold">Person with Disability (&gt;=40%)</label>
          </div>
          <div className="sm:col-span-2 lg:col-span-3 flex gap-2 justify-end">
            <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 rounded-xl border text-sm">
              {t('common.cancel')}
            </button>
            <button type="submit" className="px-5 py-2 rounded-xl bg-brand-600 text-white text-sm font-semibold">
              {t('common.save')}
            </button>
          </div>
        </form>
      )}

      {/* Family Member Cards */}
      {members.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500">
          {t('family.noMembers')}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {members.map((m) => (
            <div
              key={m.id}
              className={`bg-white dark:bg-slate-900 rounded-2xl border p-5 space-y-3 transition ${
                selectedId === m.id ? 'border-brand-600 ring-2 ring-brand-500/20' : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-brand-700">
                    {m.relationship}
                  </span>
                  <h3 className="font-bold text-base mt-1">{m.full_name}</h3>
                </div>
                <button onClick={() => handleDelete(m.id)} className="text-slate-400 hover:text-red-600 p-1">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="text-xs text-slate-500 space-y-0.5">
                <div>Gender: {m.gender || '—'} • Category: {m.caste_category || '—'}</div>
                <div>Occupation: {m.occupation || '—'}</div>
                <div>Annual Income: {m.annual_income !== null ? `Rs. ${Number(m.annual_income).toLocaleString('en-IN')}` : 'Not provided'}</div>
              </div>
              <button
                onClick={() => handleEvaluateMember(m.id)}
                className="w-full py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" /> Check Individual Eligibility
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Independent Member Evaluation Results */}
      {evaluating && (
        <div className="p-6 bg-white dark:bg-slate-900 rounded-2xl border text-center text-sm">
          Evaluating independent eligibility rules & ML ranking...
        </div>
      )}

      {evalResult && !evaluating && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <div className="flex flex-wrap justify-between items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <h2 className="text-lg font-bold">
              Independent Welfare Report: {evalResult.applicant_name}
            </h2>
            <div className="flex gap-2 text-xs font-bold">
              <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                Eligible: {evalResult.counts.eligible}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800">
                Need Info: {evalResult.counts.need_more_info}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-red-100 text-red-800">
                Not Eligible: {evalResult.counts.not_eligible}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {evalResult.eligible.slice(0, 8).map((item) => (
              <div key={item.scheme.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex justify-between items-start gap-2">
                  <h3 className="font-bold text-sm">{item.scheme.localized?.scheme_name}</h3>
                  <span className="text-xs font-bold text-brand-600 flex items-center gap-1 shrink-0">
                    <Sparkles className="w-3.5 h-3.5" /> {item.ml_ranking?.ml_relevance_percent}%
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">{item.scheme.localized?.benefits_summary}</p>
                <div className="flex gap-2 pt-1">
                  <Link to={`/schemes/${item.scheme.id}`} className="text-xs font-semibold text-brand-600 hover:underline">
                    View Details
                  </Link>
                  <a
                    href={item.scheme.official_apply_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-emerald-600 hover:underline inline-flex items-center gap-1"
                  >
                    Apply <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
