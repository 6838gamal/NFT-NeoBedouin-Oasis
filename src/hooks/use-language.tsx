
'use client';

import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import commonEn from '@/locales/en/common.json';
import homeEn from '@/locales/en/home.json';
import aboutEn from '@/locales/en/about.json';
import adminEn from '@/locales/en/admin.json';
import galleryEn from '@/locales/en/gallery.json';
import mintEn from '@/locales/en/mint.json';
import stakingEn from '@/locales/en/staking.json';

import commonAr from '@/locales/ar/common.json';
import homeAr from '@/locales/ar/home.json';
import aboutAr from '@/locales/ar/about.json';
import adminAr from '@/locales/ar/admin.json';
import galleryAr from '@/locales/ar/gallery.json';
import mintAr from '@/locales/ar/mint.json';
import stakingAr from '@/locales/ar/staking.json';


type Language = 'en' | 'ar';

type LanguageContextType = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
  dir: 'ltr' | 'rtl';
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: { 
    ...commonEn, 
    ...homeEn,
    ...aboutEn,
    ...adminEn,
    ...galleryEn,
    ...mintEn,
    ...stakingEn 
  },
  ar: { 
    ...commonAr, 
    ...homeAr,
    ...aboutAr,
    ...adminAr,
    ...galleryAr,
    ...mintAr,
    ...stakingAr
  },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const storedLang = localStorage.getItem('language');
    if (storedLang && (storedLang === 'en' || storedLang === 'ar')) {
      setLanguageState(storedLang as Language);
    } else {
      const browserLang = navigator.language.split('-')[0];
      if (browserLang === 'ar') {
        setLanguageState('ar');
      }
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
    setMobileMenuOpen(false); // Close menu on language change
  };
  
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);


  const t = useMemo(() => (key: string): string => {
    const langTranslations = translations[language] as Record<string, string>;
    const enTranslations = translations.en as Record<string, string>;
    return langTranslations?.[key] || enTranslations?.[key] || key;
  }, [language]);

  const dir = language === 'ar' ? 'rtl' : 'ltr';

  const value = { language, setLanguage, t, dir, isMobileMenuOpen, setMobileMenuOpen };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
