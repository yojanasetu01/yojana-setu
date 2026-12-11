import React, { useEffect, useState } from 'react';
import { ShieldCheck, Plus, CheckCircle2, AlertTriangle, Users, Layers } from 'lucide-react';
import { apiRequest } from '../services/api';
import { useToast } from '../context/ToastContext';

export default function AdminDashboardPage() {
  const { addToast } = useToast();
  const [analytics, setAnalytics] = useState(null);
  const [schemes, setSchemes] = useState([]);
  const [audit, setAudit] = useState({ audit_logs: [], verification_history: [], feedback_reports: [], users: [] });
  const [tab, setTab] = useState('schemes');

  const [newCode, setNewCode] = useState('');
  const [newNameEn, setNewNameEn] = useState('');
  const [newCategory, setNewCategory] = useState('Education');
  const [newGov, setNewGov] = useState('Maharashtra');
  const [newUrl, setNewUrl] = useState('https://mahadbt.maharashtra.gov.in/');

  const loadAdmin = async () => {
    try {
      const [aRes, sRes, auRes] = await Promise.all([
        apiRequest('/admin/analytics'),
        apiRequest('/admin/schemes'),
        apiRequest('/admin/audit')
      ]);
      setAnalytics(aRes);
      setSchemes(sRes.schemes || []);
      setAudit(auRes);
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  useEffect(() => {
    loadAdmin();
  }, []);

  const handleCreateScheme = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/admin/schemes', {
        method: 'POST',
        body: {
          scheme: {
            scheme_code: newCode.trim(),
            gov_level: newGov,
            department: 'Government Department',
            category: newCategory,
            target_beneficiaries: 'Eligible Citizens',
            official_apply_url: newUrl,
            official_source_url: newUrl,
            last_verified_date: new Date().toISOString().slice(0, 10),
            status: 'Active'
          },
          translations: {
            en: {
              scheme_name: newNameEn,
              purpose: 'Verified welfare scheme added by Admin.',
              description: 'Details verified on official portal.',
              target_beneficiary_text: 'Eligible citizens.',
              benefits_summary: 'Verify exact amount on official portal.',
              eligibility_summary: 'Check official guidelines.',
              application_procedure: 'Apply online via official portal.'
            }
          }
        }
      });
      setNewCode(''); setNewNameEn('');
      addToast('Scheme created & logged to audit history.', 'success');
      loadAdmin();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const toggleStatus = async (s) => {
    const nextStatus = s.status === 'Active' ? 'Inactive' : 'Active';
    try {
      await apiRequest(`/admin/schemes/${s.id}`, {
        method: 'PUT',
        body: { updates: { status: nextStatus }, reason: `Admin toggled status to ${nextStatus}` }
      });
      addToast(`Scheme marked ${nextStatus}.`, 'success');
      loadAdmin();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const resolveReport = async (id) => {
    try {
      await apiRequest(`/admin/reports/${id}`, {
        method: 'PUT',
        body: { status: 'Resolved', admin_notes: 'Reviewed by admin' }
      });
      addToast('Report resolved.', 'success');
      loadAdmin();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold flex items-center gap-2">
        <ShieldCheck className="w-6 h-6 text-indigo-600" /> Admin Verification & Management Console
      </h1>

      {analytics && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border p-4">
            <div className="text-xs text-slate-500">Total Schemes</div>
            <div className="text-2xl font-extrabold">{analytics.totals.schemes}</div>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl border p-4">
            <div className="text-xs text-slate-500">Registered Citizens</div>
            <div className="text-2xl font-extrabold">{analytics.totals.users}</div>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl border p-4">
            <div className="text-xs text-slate-500">Documents Scanned</div>
            <div className="text-2xl font-extrabold">{analytics.totals.documents_uploaded}</div>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl border p-4">
            <div className="text-xs text-slate-500">Pending Reports</div>
            <div className="text-2xl font-extrabold text-amber-600">{analytics.totals.pending_reports}</div>
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {[
          { k: 'schemes', label: 'Manage Schemes', icon: Layers },
          { k: 'reports', label: 'Flagged Reports', icon: AlertTriangle },
          { k: 'audit', label: 'Update & Audit Logs', icon: CheckCircle2 },
          { k: 'users', label: 'Users', icon: Users }
        ].map((tItem) => {
          const Icon = tItem.icon;
          return (
            <button
              key={tItem.k}
              onClick={() => setTab(tItem.k)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold ${
                tab === tItem.k ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-slate-900 border'
              }`}
            >
              <Icon className="w-4 h-4" /> {tItem.label}
            </button>
          );
        })}
      </div>

      {tab === 'schemes' && (
        <div className="space-y-6">
          <form onSubmit={handleCreateScheme} className="bg-white dark:bg-slate-900 rounded-2xl border p-5 grid grid-cols-1 sm:grid-cols-5 gap-3 items-end">
            <div>
              <label className="block text-xs font-semibold mb-1">Scheme Code</label>
              <input required value={newCode} onChange={(e) => setNewCode(e.target.value)} placeholder="MH-EDU-099" className="w-full px-3 py-2 rounded-xl border text-xs bg-white dark:bg-slate-800" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">Scheme Name (EN)</label>
              <input required value={newNameEn} onChange={(e) => setNewNameEn(e.target.value)} className="w-full px-3 py-2 rounded-xl border text-xs bg-white dark:bg-slate-800" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Level / Category</label>
              <div className="flex gap-1">
                <select value={newGov} onChange={(e) => setNewGov(e.target.value)} className="px-2 py-2 rounded-xl border text-xs bg-white dark:bg-slate-800">
                  <option value="Maharashtra">MH</option>
                  <option value="Central">Central</option>
                </select>
                <input value={newCategory} onChange={(e) => setNewCategory(e.target.value)} className="w-full px-2 py-2 rounded-xl border text-xs bg-white dark:bg-slate-800" />
              </div>
            </div>
            <button type="submit" className="py-2 px-4 rounded-xl bg-indigo-600 text-white text-xs font-semibold inline-flex items-center justify-center gap-1">
              <Plus className="w-4 h-4" /> Add Scheme
            </button>
          </form>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 dark:bg-slate-800">
                <tr>
                  <th className="p-3">Code</th>
                  <th className="p-3">Name</th>
                  <th className="p-3">Level</th>
                  <th className="p-3">Verified</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {schemes.map((s) => (
                  <tr key={s.id}>
                    <td className="p-3 font-mono">{s.scheme_code}</td>
                    <td className="p-3 font-semibold">{s.localized?.scheme_name}</td>
                    <td className="p-3">{s.gov_level}</td>
                    <td className="p-3">{s.last_verified_date}</td>
                    <td className="p-3">{s.status}</td>
                    <td className="p-3">
                      <button onClick={() => toggleStatus(s)} className="px-2.5 py-1 rounded-lg border text-xs font-semibold">
                        {s.status === 'Active' ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'reports' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border p-5 space-y-3">
          {audit.feedback_reports.map((r) => (
            <div key={r.id} className="p-3 rounded-xl border flex justify-between items-center text-xs">
              <div>
                <div className="font-bold">{r.report_type} • {r.schemes?.scheme_code || 'General'}</div>
                <div className="text-slate-600 dark:text-slate-300">{r.message}</div>
              </div>
              {r.status !== 'Resolved' ? (
                <button onClick={() => resolveReport(r.id)} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold">
                  Mark Resolved
                </button>
              ) : (
                <span className="text-emerald-600 font-bold">Resolved</span>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === 'audit' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border p-5 space-y-3">
          <h2 className="font-bold text-sm">Scheme Update History & Admin Audit Logs</h2>
          {audit.verification_history.map((h) => (
            <div key={h.id} className="p-3 rounded-xl border text-xs">
              <strong>{h.schemes?.scheme_code}</strong> — {h.reason} ({new Date(h.updated_at).toLocaleString()})
            </div>
          ))}
        </div>
      )}

      {tab === 'users' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 dark:bg-slate-800">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Role</th>
                <th className="p-3">District</th>
                <th className="p-3">Deletion Requested</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {audit.users.map((u) => (
                <tr key={u.id}>
                  <td className="p-3 font-semibold">{u.full_name}</td>
                  <td className="p-3">{u.email}</td>
                  <td className="p-3">{u.role}</td>
                  <td className="p-3">{u.district || '—'}</td>
                  <td className="p-3">{u.deletion_requested ? 'YES' : 'No'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
