import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function DisclaimerBanner() {
  const { t } = useLanguage();
  return (
    <div className="bg-blue-50 dark:bg-slate-900/90 border-b border-blue-100 dark:border-slate-800 px-4 py-2 text-xs text-blue-900 dark:text-slate-300">
      <div className="max-w-7xl mx-auto flex items-center gap-2">
        <ShieldAlert className="w-4 h-4 shrink-0 text-brand-600 dark:text-blue-400" />
        <p className="leading-snug">{t('disclaimer')}</p>
      </div>
    </div>
  );
}
