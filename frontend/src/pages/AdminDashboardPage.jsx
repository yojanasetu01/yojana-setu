import React, { useEffect, useState } from 'react';
import { ShieldCheck, Plus, CheckCircle2, AlertTriangle, Users, Layers, Trash2 } from 'lucide-react';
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
  const [newDepartment, setNewDepartment] = useState('Government Department');
  const [newTarget, setNewTarget] = useState('Eligible Citizens');
  const [newUrl, setNewUrl] = useState('');
  const [newPurpose, setNewPurpose] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newEligibility, setNewEligibility] = useState('');
  const [newBenefits, setNewBenefits] = useState('');
  const [newProcedure, setNewProcedure] = useState('');
  const [newMinAge, setNewMinAge] = useState('');
  const [newMaxAge, setNewMaxAge] = useState('');
  const [newIncomeLimit, setNewIncomeLimit] = useState('');
  const [newRequiredDocs, setNewRequiredDocs] = useState('');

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
      const requiredDocuments = newRequiredDocs
        .split('\n')
        .map((doc) => doc.trim())
        .filter(Boolean)
        .map((docType) => ({
          doc_type: docType,
          is_mandatory: true,
          description_en: docType,
          description_mr: docType,
          description_hi: docType
        }));

      await apiRequest('/admin/schemes', {
        method: 'POST',
        body: {
          scheme: {
            scheme_code: newCode.trim(),
            gov_level: newGov,
            department: newDepartment.trim(),
            category: newCategory,
            target_beneficiaries: newTarget.trim(),
            min_age: newMinAge === '' ? null : Number(newMinAge),
            max_age: newMaxAge === '' ? null : Number(newMaxAge),
            income_limit: newIncomeLimit === '' ? null : Number(newIncomeLimit),
            official_apply_url: newUrl.trim(),
            official_source_url: newUrl.trim(),
            last_verified_date: new Date().toISOString().slice(0, 10),
            status: 'Active'
          },
          translations: {
            en: {
              scheme_name: newNameEn,
              purpose: newPurpose,
              description: newDescription,
              target_beneficiary_text: newTarget,
              benefits_summary: newBenefits,
              eligibility_summary: newEligibility,
              application_procedure: newProcedure
            }
          },
          documents: requiredDocuments
        }
      });
      setNewCode('');
      setNewNameEn('');
      setNewDepartment('Government Department');
      setNewTarget('Eligible Citizens');
      setNewUrl('');
      setNewPurpose('');
      setNewDescription('');
      setNewEligibility('');
      setNewBenefits('');
      setNewProcedure('');
      setNewMinAge('');
      setNewMaxAge('');
      setNewIncomeLimit('');
      setNewRequiredDocs('');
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

  const deleteScheme = async (scheme) => {
    const confirmed = window.confirm(
      `Delete "${scheme.localized?.scheme_name || scheme.scheme_code}" permanently?\nThis action cannot be undone.`
    );
    if (!confirmed) return;

    try {
      await apiRequest(`/admin/schemes/${scheme.id}`, { method: 'DELETE' });
      addToast('Scheme deleted successfully.', 'success');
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
          { k: 'users', label: 'Users', icon: Users },
          { k: 'delete-schemes', label: 'Delete Schemes', icon: Trash2 }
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
          <form onSubmit={handleCreateScheme} className="bg-white dark:bg-slate-900 rounded-2xl border p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Scheme Code</label>
              <input required value={newCode} onChange={(e) => setNewCode(e.target.value)} placeholder="MH-EDU-099" className="w-full px-3 py-2 rounded-xl border text-xs bg-white dark:bg-slate-800" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Scheme Name (EN)</label>
              <input required value={newNameEn} onChange={(e) => setNewNameEn(e.target.value)} className="w-full px-3 py-2 rounded-xl border text-xs bg-white dark:bg-slate-800" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Government Level</label>
              <select value={newGov} onChange={(e) => setNewGov(e.target.value)} className="w-full px-3 py-2 rounded-xl border text-xs bg-white dark:bg-slate-800">
                <option value="Maharashtra">Maharashtra</option>
                <option value="Central">Central</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Category</label>
              <input required value={newCategory} onChange={(e) => setNewCategory(e.target.value)} className="w-full px-3 py-2 rounded-xl border text-xs bg-white dark:bg-slate-800" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Department</label>
              <input required value={newDepartment} onChange={(e) => setNewDepartment(e.target.value)} className="w-full px-3 py-2 rounded-xl border text-xs bg-white dark:bg-slate-800" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Target Beneficiaries</label>
              <input required value={newTarget} onChange={(e) => setNewTarget(e.target.value)} className="w-full px-3 py-2 rounded-xl border text-xs bg-white dark:bg-slate-800" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">Official Apply Portal URL</label>
              <input required type="url" value={newUrl} onChange={(e) => setNewUrl(e.target.value)} placeholder="https://..." className="w-full px-3 py-2 rounded-xl border text-xs bg-white dark:bg-slate-800" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">Purpose</label>
              <textarea required rows="2" value={newPurpose} onChange={(e) => setNewPurpose(e.target.value)} className="w-full px-3 py-2 rounded-xl border text-xs bg-white dark:bg-slate-800" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">Description</label>
              <textarea required rows="3" value={newDescription} onChange={(e) => setNewDescription(e.target.value)} className="w-full px-3 py-2 rounded-xl border text-xs bg-white dark:bg-slate-800" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">Complete Eligibility Criteria</label>
              <textarea required rows="4" value={newEligibility} onChange={(e) => setNewEligibility(e.target.value)} placeholder="Example: Certified >=40% disability (UDID), monthly family income <= Rs. 30,000." className="w-full px-3 py-2 rounded-xl border text-xs bg-white dark:bg-slate-800" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Minimum Age</label>
              <input type="number" min="0" value={newMinAge} onChange={(e) => setNewMinAge(e.target.value)} placeholder="0" className="w-full px-3 py-2 rounded-xl border text-xs bg-white dark:bg-slate-800" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Maximum Age</label>
              <input type="number" min="0" value={newMaxAge} onChange={(e) => setNewMaxAge(e.target.value)} placeholder="No maximum" className="w-full px-3 py-2 rounded-xl border text-xs bg-white dark:bg-slate-800" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">Annual Income Limit (Rs.)</label>
              <input type="number" min="0" value={newIncomeLimit} onChange={(e) => setNewIncomeLimit(e.target.value)} placeholder="360000" className="w-full px-3 py-2 rounded-xl border text-xs bg-white dark:bg-slate-800" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">Main Benefits</label>
              <textarea required rows="3" value={newBenefits} onChange={(e) => setNewBenefits(e.target.value)} className="w-full px-3 py-2 rounded-xl border text-xs bg-white dark:bg-slate-800" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">Required Documents (one per line)</label>
              <textarea required rows="4" value={newRequiredDocs} onChange={(e) => setNewRequiredDocs(e.target.value)} placeholder={'UDID Card\nIncome Certificate\nAadhaar Card'} className="w-full px-3 py-2 rounded-xl border text-xs bg-white dark:bg-slate-800" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">Application Procedure</label>
              <textarea required rows="4" value={newProcedure} onChange={(e) => setNewProcedure(e.target.value)} placeholder="Describe application steps..." className="w-full px-3 py-2 rounded-xl border text-xs bg-white dark:bg-slate-800" />
            </div>
            <button type="submit" className="sm:col-span-2 py-2.5 px-4 rounded-xl bg-indigo-600 text-white text-xs font-semibold inline-flex items-center justify-center gap-1">
              <Plus className="w-4 h-4" /> Add Complete Scheme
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

      {tab === 'delete-schemes' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border overflow-x-auto">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800">
            <h2 className="font-bold text-sm">Delete Schemes</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Permanently delete a scheme and its related details. This action cannot be undone.
            </p>
          </div>
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 dark:bg-slate-800">
              <tr>
                <th className="p-3">Code</th>
                <th className="p-3">Name</th>
                <th className="p-3">Level</th>
                <th className="p-3">Status</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {schemes.map((scheme) => (
                <tr key={scheme.id}>
                  <td className="p-3 font-mono">{scheme.scheme_code}</td>
                  <td className="p-3 font-semibold">{scheme.localized?.scheme_name}</td>
                  <td className="p-3">{scheme.gov_level}</td>
                  <td className="p-3">{scheme.status}</td>
                  <td className="p-3">
                    <button
                      onClick={() => deleteScheme(scheme)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
