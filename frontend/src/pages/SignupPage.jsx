import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, UserPlus } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../services/supabaseClient';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';

function validateStrongPassword(pw) {
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(pw);
}

export default function SignupPage() {
  const { lang, t } = useLanguage();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!validateStrongPassword(password)) {
      setError(t('auth.passwordHint'));
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!isSupabaseConfigured || !supabase) {
      setError('Supabase is not configured in frontend/.env.');
      return;
    }

    setLoading(true);
    try {
      const { data, error: signErr } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: fullName.trim(),
            preferred_language: lang
          }
        }
      });

      if (signErr) throw signErr;

      // Always route to dedicated OTP screen unless user already confirmed
      if (data?.user?.identities?.length === 0) {
        throw new Error('An account with this email already exists.');
      }

      addToast('Verification OTP sent to your email!', 'success');
      navigate('/verify-otp', { state: { email: email.trim() } });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg p-6 sm:p-8">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold">{t('auth.signupTitle')}</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{t('auth.signupSubtitle')}</p>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSignup} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold mb-1">{t('auth.fullName')}</label>
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
              placeholder="Ramesh Patil"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1">{t('auth.email')}</label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
              placeholder="citizen@example.com"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1">{t('auth.password')}</label>
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
              placeholder="••••••••"
            />
          </div>
          <p className="text-[11px] text-slate-500 mt-1">{t('auth.passwordHint')}</p>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1">{t('auth.confirmPassword')}</label>
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
              placeholder="••••••••"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white font-semibold shadow-sm transition"
        >
          <UserPlus className="w-4 h-4" />
          {loading ? t('common.loading') : t('auth.createAccountBtn')}
        </button>
      </form>

      <p className="text-center text-sm text-slate-500 mt-6">
        {t('auth.haveAccount')}{' '}
        <Link to="/login" className="text-brand-600 font-semibold hover:underline">
          {t('nav.login')}
        </Link>
      </p>
    </div>
  );
}
