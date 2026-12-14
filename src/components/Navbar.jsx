import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { useLang } from '../i18n/context';
import { useTheme } from '../hooks/useTheme';
import { SITE } from '../lib/site';
import './Navbar.css';

export default function Navbar() {
  const { t, otherLangHref, otherLangCode } = useLang();
  const { isDark, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const hrefLangAttr = otherLangCode === 'ms' ? 'ms-MY' : 'en';

  return (
    <nav className="navbar" aria-label="Primary">
      <div className="container nav-inner">
        <a href="#top" className="nav-brand">
          <span className="brand-mark mono" aria-hidden="true">{SITE.initials}</span>
          <span className="brand-copy">
            <span className="brand-name">{SITE.shortBrand}</span>
            <span className="brand-role mono">{t.nav.brandRole}</span>
          </span>
        </a>

        <div className="nav-links">
          {t.nav.links.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-controls">
          <a
            href={otherLangHref}
            hrefLang={hrefLangAttr}
            title={t.nav.langSwitchTitle}
            className="nav-icon-btn mono"
          >
            {t.nav.langSwitchLabel}
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            className="nav-icon-btn"
            aria-label={isDark ? t.nav.themeToggleDark : t.nav.themeToggleLight}
            title={isDark ? t.nav.themeToggleDark : t.nav.themeToggleLight}
          >
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <a href="#contact" className="btn btn-primary nav-cta">
            <span>{t.nav.cta}</span>
            <ArrowUpRight size={16} />
          </a>

          <button
            type="button"
            className="nav-icon-btn mobile-menu-trigger"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? t.nav.menuClose : t.nav.menuOpen}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-nav-drawer" className="mobile-drawer">
          <div className="container mobile-drawer-inner">
            {t.nav.links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="btn btn-primary mobile-cta"
              onClick={() => setMenuOpen(false)}
            >
              {t.nav.cta}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
