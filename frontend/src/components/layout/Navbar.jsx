import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Menu, X, Sun, Moon, Globe, User, Settings, Bookmark, FileText,
  LogOut, ShieldCheck, Home, Layers, CheckCircle2, Users, FileScan,
  GitCompare, Bot
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { apiRequest } from '../../services/api';

export default function Navbar() {
  const { user, profile, logout } = useAuth();
  const { lang, setLang, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const navItems = [
    { to: '/', label: t('nav.home'), icon: Home },
    { to: '/schemes', label: t('nav.allSchemes'), icon: Layers },
    { to: '/eligible', label: t('nav.eligibleSchemes'), icon: CheckCircle2 },
    { to: '/family', label: t('nav.familyWelfare'), icon: Users },
    { to: '/documents', label: t('nav.documents'), icon: FileScan },
    { to: '/compare', label: t('nav.comparison'), icon: GitCompare },
    { to: '/assistant', label: t('nav.assistant'), icon: Bot },
    { to: '/profile', label: t('nav.profile'), icon: User }
  ];

  const handleLanguageChange = async (nextLang) => {
    setLang(nextLang);
    if (user) {
      try {
        await apiRequest('/profile', {
          method: 'PUT',
          body: { preferred_language: nextLang }
        });
      } catch {
        // persisted locally even if offline
      }
    }
  };

  const handleThemeToggle = async () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    toggleTheme();
    if (user) {
      try {
        await apiRequest('/profile', {
          method: 'PUT',
          body: { theme_preference: next }
        });
      } catch {
        // persisted locally
      }
    }
  };

  const handleLogout = async () => {
    setDropdownOpen(false);
    setMobileOpen(false);
    await logout();
    navigate('/login');
  };

  const initials = (profile?.full_name || user?.email || 'YS')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 text-white font-extrabold flex items-center justify-center shadow">
              YS
            </div>
            <div className="leading-tight">
              <div className="font-extrabold text-sm sm:text-base text-brand-800 dark:text-blue-400 tracking-tight">
                {t('brand')}
              </div>
              <div className="hidden sm:block text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                {t('tagline')}
              </div>
            </div>
          </Link>
        </div>

        {/* Desktop 8-option Navigation */}
        <nav className="hidden lg:flex items-center gap-1 overflow-x-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-brand-700'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Controls: Language, Theme, Avatar Dropdown */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Language Switcher */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg p-0.5 text-xs font-semibold">
            <Globe className="w-3.5 h-3.5 ml-1.5 mr-1 text-brand-600 hidden sm:block" />
            {[
              { code: 'en', label: 'EN' },
              { code: 'mr', label: 'मराठी' },
              { code: 'hi', label: 'हिंदी' }
            ].map((l) => (
              <button
                key={l.code}
                onClick={() => handleLanguageChange(l.code)}
                className={`px-2 py-1 rounded-md transition ${
                  lang === l.code
                    ? 'bg-white dark:bg-slate-700 text-brand-700 dark:text-blue-300 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={handleThemeToggle}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* User Avatar Dropdown or Login Button */}
          {user ? (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen((o) => !o)}
                className="w-9 h-9 rounded-full overflow-hidden border-2 border-brand-600 flex items-center justify-center bg-brand-100 text-brand-800 font-bold text-xs focus:outline-none focus:ring-2 focus:ring-brand-500"
                aria-label="User menu"
              >
                {profile?.avatar_url ? (
                  <img src={profile.avatar_url} alt={profile.full_name} className="w-full h-full object-cover" />
                ) : (
                  initials
                )}
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 py-2 z-50">
                  <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800">
                    <p className="text-sm font-bold truncate">{profile?.full_name || 'Citizen'}</p>
                    <p className="text-xs text-slate-500 truncate">{user.email}</p>
                  </div>
                  <Link
                    to="/profile"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    <User className="w-4 h-4 text-brand-600" /> {t('nav.myProfile')}
                  </Link>
                  <Link
                    to="/profile?tab=settings"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    <Settings className="w-4 h-4 text-brand-600" /> {t('nav.settings')}
                  </Link>
                  <Link
                    to="/profile?tab=saved"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    <Bookmark className="w-4 h-4 text-brand-600" /> {t('nav.savedSchemes')}
                  </Link>
                  <Link
                    to="/documents"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    <FileText className="w-4 h-4 text-brand-600" /> {t('nav.docHistory')}
                  </Link>
                  {profile?.role === 'admin' && (
                    <Link
                      to="/admin"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-sm text-indigo-600 dark:text-indigo-400 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      <ShieldCheck className="w-4 h-4" /> {t('nav.adminPanel')}
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 border-t border-slate-100 dark:border-slate-800 mt-1"
                  >
                    <LogOut className="w-4 h-4" /> {t('nav.logout')}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-semibold shadow-sm"
            >
              {t('nav.login')}
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Slide-Out Navigation Drawer */}
      {mobileOpen &&
        createPortal(
        <div className="fixed inset-0 z-[100] lg:hidden flex">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <div className="relative z-10 w-72 max-w-[85vw] bg-white dark:bg-slate-900 h-full shadow-2xl p-4 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                <span className="font-extrabold text-brand-700 dark:text-blue-400">{t('brand')}</span>
                <button onClick={() => setMobileOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="mt-4 space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold ${
                          isActive
                            ? 'bg-brand-600 text-white'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`
                      }
                    >
                      <Icon className="w-4 h-4" />
                      {item.label}
                    </NavLink>
                  );
                })}
                {profile?.role === 'admin' && (
                  <NavLink
                    to="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <ShieldCheck className="w-4 h-4" /> {t('nav.adminPanel')}
                  </NavLink>
                )}
              </div>
            </div>
            {user && (
              <button
                onClick={handleLogout}
                className="mt-6 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-red-50 text-red-600 font-semibold text-sm"
              >
                <LogOut className="w-4 h-4" /> {t('nav.logout')}
              </button>
            )}
          </div>
        </div>,
        document.body
      )}
    </header>
  );
}
