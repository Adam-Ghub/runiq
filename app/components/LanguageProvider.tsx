'use client';

import { createContext, useContext, useEffect, useState } from 'react';

export type Lang = 'cs' | 'en';

interface LangContextValue {
  lang: Lang;
  toggleLang: () => void;
}

const LangContext = createContext<LangContextValue>({
  lang: 'cs',
  toggleLang: () => {},
});

export function useLang() {
  return useContext(LangContext);
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('cs');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('runiq-lang') as Lang | null;
    if (stored === 'en' || stored === 'cs') setLang(stored);
    setMounted(true);
  }, []);

  const toggleLang = () => {
    setLang(prev => {
      const next: Lang = prev === 'cs' ? 'en' : 'cs';
      localStorage.setItem('runiq-lang', next);
      return next;
    });
  };

  return (
    <LangContext.Provider value={{ lang: mounted ? lang : 'cs', toggleLang }}>
      {children}
    </LangContext.Provider>
  );
}
