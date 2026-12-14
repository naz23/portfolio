import { createContext, useContext } from 'react';
import en from '../content/en.js';
import ms from '../content/ms.js';

export const dictionaries = { en, ms };

export const LanguageContext = createContext({
  lang: 'en',
  t: en,
  otherLangHref: '/portfolio/ms/',
  otherLangCode: 'ms',
});

export function useLang() {
  return useContext(LanguageContext);
}
