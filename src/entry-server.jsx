import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import LanguageProvider from './i18n/LanguageProvider';
import { dictionaries } from './i18n/context';
import { buildHead } from './seo/meta';

export function render(lang = 'en') {
  const safeLang = lang === 'ms' ? 'ms' : 'en';
  const t = dictionaries[safeLang];
  const html = renderToString(
    <StrictMode>
      <LanguageProvider lang={safeLang}>
        <App />
      </LanguageProvider>
    </StrictMode>
  );
  const head = buildHead(safeLang, t);
  return { html, head, htmlLang: t.htmlLang };
}
