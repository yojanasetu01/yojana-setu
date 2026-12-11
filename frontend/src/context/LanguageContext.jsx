import React, { createContext, useContext, useEffect, useState } from 'react';
import en from '../locales/en.json';
import mr from '../locales/mr.json';
import hi from '../locales/hi.json';

const TRANSLATIONS = { en, mr, hi };
const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    const saved = localStorage.getItem('ys_lang');
    return saved && ['en', 'mr', 'hi'].includes(saved) ? saved : 'en';
  });

  useEffect(() => {
    localStorage.setItem('ys_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (nextLang) => {
    if (['en', 'mr', 'hi'].includes(nextLang)) {
      setLangState(nextLang);
    }
  };

  const t = (keyPath) => {
    const parts = keyPath.split('.');
    let node = TRANSLATIONS[lang] || en;
    for (const p of parts) {
      if (node && typeof node === 'object' && p in node) {
        node = node[p];
      } else {
        // fallback to English
        let fb = en;
        for (const ep of parts) fb = fb?.[ep];
        return fb || keyPath;
      }
    }
    return node;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
