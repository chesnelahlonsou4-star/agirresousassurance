import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isGoogleTranslated: boolean;
  activeTranslationTag: string | null;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    // Check url hash/search for googtrans(xx) or googtrans=xx
    const hash = window.location.hash;
    const search = window.location.search;
    const match = (hash + search).match(/googtrans[(=]([a-z]{2})[)]?/i);
    if (match && match[1]) {
      const code = match[1].toLowerCase() as Language;
      if (TRANSLATIONS[code]) return code;
    }
    const saved = localStorage.getItem('ara_lang') as Language;
    return saved && TRANSLATIONS[saved] ? saved : 'fr';
  });

  const [isGoogleTranslated, setIsGoogleTranslated] = useState<boolean>(() => {
    return /googtrans/i.test(window.location.hash + window.location.search);
  });

  const [activeTranslationTag, setActiveTranslationTag] = useState<string | null>(() => {
    const match = (window.location.hash + window.location.search).match(/googtrans[(=]([a-z]{2})[)]?/i);
    return match ? match[1].toUpperCase() : null;
  });

  useEffect(() => {
    const handleLocationChange = () => {
      const fullUrl = window.location.hash + window.location.search;
      const match = fullUrl.match(/googtrans[(=]([a-z]{2})[)]?/i);
      if (match && match[1]) {
        const code = match[1].toLowerCase() as Language;
        if (TRANSLATIONS[code]) {
          setLanguageState(code);
          setIsGoogleTranslated(true);
          setActiveTranslationTag(match[1].toUpperCase());
        }
      }
    };

    window.addEventListener('hashchange', handleLocationChange);
    handleLocationChange();
    return () => window.removeEventListener('hashchange', handleLocationChange);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('ara_lang', lang);
  };

  const t = (key: string): string => {
    const langDict = TRANSLATIONS[language] || TRANSLATIONS['fr'];
    return langDict[key] || TRANSLATIONS['fr'][key] || key;
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isGoogleTranslated, activeTranslationTag }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
