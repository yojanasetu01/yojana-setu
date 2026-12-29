import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { User, Camera, Trash2, Download, ShieldAlert, Bookmark, History, Bell } from 'lucide-react';
import { apiRequest } from '../services/api';
import { supabase } from '../services/supabaseClient';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import {
  disablePushNotifications,
  enablePushNotifications,
  getPushNotificationStatus,
  sendTestPushNotification
} from '../services/pushNotifications';

export default function ProfilePage() {
  const { user, profile, refreshProfile } = useAuth();
  const { lang, setLang, t } = useLanguage();
  const { theme, setTheme } = useTheme();
  const { addToast } = useToast();
  const [searchParams] = useSearchParams();

  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'profile');
  const [form, setForm] = useState({});
  const [consents, setConsents] = useState([]);
  const [savedSchemes, setSavedSchemes] = useState([]);
  const [eligHistory, setEligHistory] = useState([]);
  const [saving, setSaving] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [notificationsBusy, setNotificationsBusy] = useState(false);

  useEffect(() => {
    const tParam = searchParams.get('tab');
    if (tParam) setActiveTab(tParam);
  }, [searchParams]);

  useEffect(() => {
    if (profile) setForm(profile);
    getPushNotificationStatus().then(setNotificationsEnabled);
    apiRequest('/profile')
      .then((d) => setConsents(d.consents || []))
      .catch(() => {});
    apiRequest('/saved-schemes')
      .then((d) => setSavedSchemes(d.saved || []))
      .catch(() => {});
    apiRequest('/eligibility/history')
      .then((d) => setEligHistory(d.history || []))
      .catch(() => {});
  }, [profile]);

  const handleNotificationToggle = async () => {
    setNotificationsBusy(true);
    try {
      if (notificationsEnabled) {
        await disablePushNotifications();
        setNotificationsEnabled(false);
        addToast('Notifications disabled.', 'info');
      } else {
        await enablePushNotifications();
        setNotificationsEnabled(true);
        addToast('Notifications enabled.', 'success');
      }
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setNotificationsBusy(false);
    }
  };

  const handleTestNotification = async () => {
    try {
      const result = await sendTestPushNotification();
      addToast(`Test notification sent to ${result.sent} device(s).`, 'success');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiRequest('/profile', { method: 'PUT', body: form });
      await refreshProfile();
      addToast('Profile updated successfully!', 'success');
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !supabase || !user) return;
    try {
      const path = `${user.id}/avatar_${Date.now()}`;
      const { error } = await supabase.storage.from('avatars').upload(path, file, { upsert: true });
      if (error) throw error;
      const { data: pub } = supabase.storage.from('avatars').getPublicUrl(path);
      await apiRequest('/profile', { method: 'PUT', body: { avatar_url: pub.publicUrl } });
      await refreshProfile();
      addToast('Profile photo updated!', 'success');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleRemoveAvatar = async () => {
    try {
      await apiRequest('/profile', { method: 'PUT', body: { avatar_url: null } });
      await refreshProfile();
      addToast('Profile photo removed.', 'info');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleConsentToggle = async (consentType, current) => {
    try {
      await apiRequest('/profile/consents', {
        method: 'POST',
        body: { consent_type: consentType, granted: !current }
      });
      setConsents((prev) => prev.map((c) => (c.consent_type === consentType ? { ...c, granted: !current } : c)));
      addToast('Consent updated.', 'success');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleExportData = async () => {
    try {
      const data = await apiRequest('/profile/export');
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'yojana-setu-my-data.json';
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleRequestDeletion = async () => {
    if (!window.confirm('Are you sure you want to request account & personal data deletion?')) return;
    try {
      await apiRequest('/profile/delete-request', { method: 'POST' });
      await refreshProfile();
      addToast('Account & personal data deletion request recorded.', 'info');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold">{t('profile.title')}</h1>

      <div className="flex flex-wrap gap-2">
        {[
          { key: 'profile', label: t('nav.myProfile'), icon: User },
          { key: 'settings', label: t('nav.settings'), icon: ShieldAlert },
          { key: 'saved', label: t('nav.savedSchemes'), icon: Bookmark },
          { key: 'history', label: 'Eligibility History', icon: History }
        ].map((tb) => {
          const Icon = tb.icon;
          return (
            <button
              key={tb.key}
              onClick={() => setActiveTab(tb.key)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold ${
                activeTab === tb.key
                  ? 'bg-brand-600 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" /> {tb.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'profile' && (
        <form
          onSubmit={handleSaveProfile}
          className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6"
        >
          {/* Avatar Section */}
          <div className="flex flex-wrap items-center gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div className="w-20 h-20 rounded-full overflow-hidden bg-brand-100 text-brand-700 font-bold text-xl flex items-center justify-center border-2 border-brand-600">
              {profile?.avatar_url ? (
                <img src={profile.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                (profile?.full_name || 'YS').slice(0, 2).toUpperCase()
              )}
            </div>
            <div className="space-y-2">
              <div className="flex flex-wrap gap-2">
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-600 text-white text-xs font-semibold cursor-pointer">
                  <Camera className="w-4 h-4" /> Upload / Update Photo
                  <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
                </label>
                {profile?.avatar_url && (
                  <button type="button" onClick={handleRemoveAvatar} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-red-200 text-red-600 text-xs font-semibold">
                    <Trash2 className="w-4 h-4" /> Delete Photo
                  </button>
                )}
              </div>
              <p className="text-xs text-slate-500">Circular profile photo displayed in navbar.</p>
            </div>
          </div>

          <h2 className="text-lg font-bold">{t('profile.personalInfo')}</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            <div>
              <label className="block text-xs font-semibold mb-1">{t('auth.fullName')}</label>
              <input value={form.full_name || ''} onChange={(e) => setForm({ ...form, full_name: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Mobile Number</label>
              <input value={form.mobile_number || ''} onChange={(e) => setForm({ ...form, mobile_number: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Date of Birth</label>
              <input type="date" value={form.date_of_birth || ''} onChange={(e) => setForm({ ...form, date_of_birth: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Gender</label>
              <select value={form.gender || ''} onChange={(e) => setForm({ ...form, gender: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">
                <option value="">-- Select --</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="Prefer Not to Say">Prefer Not to Say</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">State</label>
              <input value={form.state || 'Maharashtra'} onChange={(e) => setForm({ ...form, state: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">District</label>
              <input value={form.district || ''} onChange={(e) => setForm({ ...form, district: e.target.value })} placeholder="e.g. Satara / Pune / Kolhapur" className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Taluka</label>
              <input value={form.taluka || ''} onChange={(e) => setForm({ ...form, taluka: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Village / City</label>
              <input value={form.village || ''} onChange={(e) => setForm({ ...form, village: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Education</label>
              <input value={form.education || ''} onChange={(e) => setForm({ ...form, education: e.target.value })} placeholder="e.g. Diploma / Graduate" className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Occupation</label>
              <select value={form.occupation || ''} onChange={(e) => setForm({ ...form, occupation: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">
                <option value="">-- Select --</option>
                <option value="Student">Student</option>
                <option value="Farmer">Farmer</option>
                <option value="Homemaker">Homemaker</option>
                <option value="Self-Employed">Self-Employed</option>
                <option value="Construction Worker">Construction Worker</option>
                <option value="Unemployed">Unemployed</option>
                <option value="Salaried">Salaried</option>
                <option value="Retired">Retired</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Annual Family Income (Rs.)</label>
              <input type="number" min="0" value={form.annual_family_income ?? ''} onChange={(e) => setForm({ ...form, annual_family_income: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Caste / Category (Voluntary)</label>
              <select value={form.caste_category || ''} onChange={(e) => setForm({ ...form, caste_category: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">
                <option value="">-- Prefer Not to Specify --</option>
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
          </div>

          <div className="flex items-center gap-2">
            <input id="pDis" type="checkbox" checked={Boolean(form.disability_status)} onChange={(e) => setForm({ ...form, disability_status: e.target.checked })} />
            <label htmlFor="pDis" className="text-xs font-semibold">Person with Disability (&gt;=40%)</label>
          </div>

          {/* Aadhaar Privacy Notice */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300">
            <strong>Aadhaar Verification Status: Unavailable (Privacy-First Mode).</strong> Live UIDAI e-KYC integration requires authorized AUA/KUA licensing. Full Aadhaar numbers are never stored or requested; continue using your profile fields safely.
          </div>

          <button type="submit" disabled={saving} className="px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold">
            {saving ? t('common.loading') : t('profile.saveProfile')}
          </button>
        </form>
      )}

      {activeTab === 'settings' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-start gap-3">
              <Bell className="w-5 h-5 text-brand-600 mt-0.5" />
              <div>
                <h2 className="text-lg font-bold">Push Notifications</h2>
                <p className="text-sm text-slate-500 mt-1">
                  Receive Yojana Setu updates even when the app or website is closed.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleNotificationToggle}
                disabled={notificationsBusy}
                className={`px-4 py-2 rounded-xl text-xs font-semibold ${
                  notificationsEnabled
                    ? 'border border-red-200 text-red-600'
                    : 'bg-brand-600 text-white'
                }`}
              >
                {notificationsBusy ? 'Please wait...' : notificationsEnabled ? 'Disable Notifications' : 'Allow Notifications'}
              </button>
              {notificationsEnabled && (
                <button type="button" onClick={handleTestNotification} className="px-4 py-2 rounded-xl border border-brand-600 text-brand-600 text-xs font-semibold">
                  Send Test Notification
                </button>
              )}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <h2 className="text-lg font-bold">{t('profile.appearance')}</h2>
            <div className="flex flex-wrap gap-4">
              <div>
                <div className="text-xs font-semibold mb-1.5">Theme</div>
                <div className="flex gap-2">
                  <button onClick={async () => { setTheme('light'); await apiRequest('/profile', { method: 'PUT', body: { theme_preference: 'light' } }).catch(() => {}); }} className={`px-4 py-2 rounded-xl border text-xs font-semibold ${theme === 'light' ? 'bg-brand-600 text-white' : ''}`}>
                    {t('profile.lightMode')}
                  </button>
                  <button onClick={async () => { setTheme('dark'); await apiRequest('/profile', { method: 'PUT', body: { theme_preference: 'dark' } }).catch(() => {}); }} className={`px-4 py-2 rounded-xl border text-xs font-semibold ${theme === 'dark' ? 'bg-brand-600 text-white' : ''}`}>
                    {t('profile.darkMode')}
                  </button>
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold mb-1.5">{t('profile.language')}</div>
                <div className="flex gap-2">
                  {[
                    { code: 'en', label: 'English' },
                    { code: 'mr', label: 'मराठी' },
                    { code: 'hi', label: 'हिंदी' }
                  ].map((l) => (
                    <button
                      key={l.code}
                      onClick={async () => { setLang(l.code); await apiRequest('/profile', { method: 'PUT', body: { preferred_language: l.code } }).catch(() => {}); }}
                      className={`px-4 py-2 rounded-xl border text-xs font-semibold ${lang === l.code ? 'bg-brand-600 text-white' : ''}`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <h2 className="text-lg font-bold">{t('profile.privacyTitle')}</h2>
            <div className="space-y-2">
              {consents.map((c) => (
                <label key={c.consent_type} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs font-semibold">
                  <span>Consent: {c.consent_type}</span>
                  <input type="checkbox" checked={c.granted} onChange={() => handleConsentToggle(c.consent_type, c.granted)} />
                </label>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <button onClick={handleExportData} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-brand-600 text-brand-600 text-xs font-semibold">
                <Download className="w-4 h-4" /> {t('profile.exportData')}
              </button>
              <button onClick={handleRequestDeletion} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-semibold">
                <Trash2 className="w-4 h-4" /> {t('profile.requestDelete')}
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'saved' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-3">
          <h2 className="text-lg font-bold">{t('nav.savedSchemes')} ({savedSchemes.length})</h2>
          {savedSchemes.length === 0 ? (
            <p className="text-sm text-slate-500">No saved schemes yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {savedSchemes.map((item) => {
                const tr = item.schemes?.scheme_translations?.find((x) => x.language === lang) || item.schemes?.scheme_translations?.[0];
                return (
                  <Link key={item.id} to={`/schemes/${item.scheme_id}`} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-brand-500">
                    <div className="font-bold text-sm">{tr?.scheme_name || item.schemes?.scheme_code}</div>
                    <div className="text-xs text-slate-500 mt-1">{item.schemes?.category} • {item.schemes?.gov_level}</div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === 'history' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-3">
          <h2 className="text-lg font-bold">Recent Eligibility History</h2>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {eligHistory.slice(0, 30).map((h) => {
              const tr = h.schemes?.scheme_translations?.find((x) => x.language === lang) || h.schemes?.scheme_translations?.[0];
              return (
                <div key={h.id} className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex justify-between items-center text-xs">
                  <div>
                    <div className="font-bold">{tr?.scheme_name || h.schemes?.scheme_code}</div>
                    <div className="text-slate-500">
                      For: {h.family_members ? `${h.family_members.full_name} (${h.family_members.relationship})` : 'Self'} • {new Date(h.evaluated_at).toLocaleDateString()}
                    </div>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full font-bold ${
                    h.status === 'ELIGIBLE' ? 'bg-emerald-100 text-emerald-800' : h.status === 'NEED_MORE_INFO' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {h.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
