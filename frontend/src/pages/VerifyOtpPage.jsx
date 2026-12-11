import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ShieldCheck, RefreshCw } from 'lucide-react';
import { supabase } from '../services/supabaseClient';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';

export default function VerifyOtpPage() {
  const { t } = useLanguage();
  const { addToast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();

  const [email, setEmail] = useState(location.state?.email || '');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState('');

  const handleVerify = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || otp.trim().length < 6) {
      setError('Enter a valid email and the 6-digit OTP code.');
      return;
    }
    setLoading(true);
    try {
      const { data, error: verErr } = await supabase.auth.verifyOtp({
        email: email.trim(),
        token: otp.trim(),
        type: 'signup'
      });
      if (verErr) throw verErr;

      addToast('Email verified successfully! Your account is now active.', 'success');
      if (data?.session) {
        navigate('/profile');
      } else {
        navigate('/login');
      }
    } catch (err) {
      setError(err.message || 'Invalid or expired OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!email.trim()) return;
    setResending(true);
    setError('');
    try {
      const { error: resErr } = await supabase.auth.resend({
        type: 'signup',
        email: email.trim()
      });
      if (resErr) throw resErr;
      addToast('A fresh OTP has been sent to your email.', 'success');
    } catch (err) {
      setError(err.message);
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg p-6 sm:p-8">
      <div className="text-center mb-6">
        <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-slate-800 text-brand-600 flex items-center justify-center mx-auto mb-3">
          <ShieldCheck className="w-7 h-7" />
        </div>
        <h1 className="text-2xl font-bold">{t('auth.otpTitle')}</h1>
        <p className="text-sm text-slate-500 mt-1">
          {t('auth.otpSubtitle')} <strong className="text-slate-800 dark:text-slate-200">{email}</strong>
        </p>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleVerify} className="space-y-4">
        {!location.state?.email && (
          <div>
            <label className="block text-sm font-semibold mb-1">{t('auth.email')}</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            />
          </div>
        )}

        <div>
          <label className="block text-sm font-semibold mb-1">{t('auth.otpLabel')}</label>
          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            required
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
            placeholder="123456"
            className="w-full text-center tracking-[0.5em] text-xl font-bold px-3 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-brand-500 outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white font-semibold shadow-sm"
        >
          {loading ? t('common.loading') : t('auth.verifyOtpBtn')}
        </button>
      </form>

      <button
        type="button"
        onClick={handleResend}
        disabled={resending}
        className="mt-4 w-full flex items-center justify-center gap-2 py-2 text-sm text-brand-600 font-semibold hover:underline"
      >
        <RefreshCw className={`w-4 h-4 ${resending ? 'animate-spin' : ''}`} />
        {t('auth.resendOtp')}
      </button>
    </div>
  );
}
