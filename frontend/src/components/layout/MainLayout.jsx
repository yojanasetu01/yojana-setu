import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Layers, CheckCircle2, FileScan, Bot } from 'lucide-react';
import Navbar from './Navbar';
import DisclaimerBanner from '../common/DisclaimerBanner';
import { useLanguage } from '../../context/LanguageContext';

export default function MainLayout({ children }) {
  const { t } = useLanguage();

  const bottomTabs = [
    { to: '/', label: t('nav.home'), icon: Home },
    { to: '/schemes', label: t('nav.allSchemes'), icon: Layers },
    { to: '/eligible', label: t('nav.eligibleSchemes'), icon: CheckCircle2 },
    { to: '/documents', label: t('nav.documents'), icon: FileScan },
    { to: '/assistant', label: t('nav.assistant'), icon: Bot }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar />
      <DisclaimerBanner />

      <main className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 py-6 pb-24 lg:pb-10">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          {children}
        </motion.div>
      </main>

      <footer className="hidden lg:block border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-5 px-6 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>
            <strong>YOJANA SETU</strong> — AI Government Welfare Assistant (Diploma AIML Mega Project)
          </span>
          <span>{t('disclaimer')}</span>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex justify-around py-1.5 px-1">
        {bottomTabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center px-2 py-1 rounded-lg text-[10px] font-semibold ${
                  isActive ? 'text-brand-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400'
                }`
              }
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span className="truncate max-w-[64px]">{tab.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
