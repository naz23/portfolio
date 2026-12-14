import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import LanguageProvider from './i18n/LanguageProvider';

const lang = window.location.pathname.includes('/ms') ? 'ms' : 'en';
const rootEl = document.getElementById('root');

const app = (
  <StrictMode>
    <LanguageProvider lang={lang}>
      <App />
    </LanguageProvider>
  </StrictMode>
);

if (rootEl.firstElementChild) {
  hydrateRoot(rootEl, app);
} else {
  createRoot(rootEl).render(app);
}
