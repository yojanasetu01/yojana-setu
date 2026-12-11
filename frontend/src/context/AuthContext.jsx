import React, { createContext, useContext, useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../services/supabaseClient';
import { apiRequest } from '../services/api';
import { useLanguage } from './LanguageContext';
import { useTheme } from './ThemeContext';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const { setLang } = useLanguage();
  const { setTheme } = useTheme();

  const loadProfile = async () => {
    try {
      const data = await apiRequest('/profile');
      if (data?.profile) {
        setProfile(data.profile);
        if (data.profile.preferred_language) setLang(data.profile.preferred_language);
        if (data.profile.theme_preference) setTheme(data.profile.theme_preference);
      }
    } catch {
      // fallback direct supabase read if backend unavailable
      if (supabase) {
        const { data: sess } = await supabase.auth.getUser();
        if (sess?.user) {
          const { data: prof } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', sess.user.id)
            .single();
          if (prof) {
            setProfile(prof);
            if (prof.preferred_language) setLang(prof.preferred_language);
            if (prof.theme_preference) setTheme(prof.theme_preference);
          }
        }
      }
    }
  };

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(async ({ data }) => {
      const currentUser = data?.session?.user || null;
      setUser(currentUser);
      if (currentUser) await loadProfile();
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(async (_event, session) => {
      const nextUser = session?.user || null;
      setUser(nextUser);
      if (nextUser) {
        await loadProfile();
      } else {
        setProfile(null);
      }
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  const logout = async () => {
    if (supabase) await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        setProfile,
        refreshProfile: loadProfile,
        loading,
        logout,
        isConfigured: isSupabaseConfigured
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
