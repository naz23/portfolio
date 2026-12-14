import { useEffect } from 'react';
import { LanguageContext, dictionaries } from './context';

export default function LanguageProvider({ lang = 'en', children }) {
  const safeLang = lang === 'ms' ? 'ms' : 'en';
  const t = dictionaries[safeLang];
  const base = import.meta.env.BASE_URL || '/portfolio/';
  const otherLangCode = safeLang === 'en' ? 'ms' : 'en';
  const otherLangHref = safeLang === 'en' ? `${base}ms/` : base;

  useEffect(() => {
    document.documentElement.lang = safeLang === 'ms' ? 'ms-MY' : 'en';
    document.title = t.meta.title;
  }, [safeLang, t.meta.title]);

  return (
    <LanguageContext.Provider value={{ lang: safeLang, t, otherLangHref, otherLangCode }}>
      {children}
    </LanguageContext.Provider>
  );
}
