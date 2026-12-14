import { FaGithub, FaLinkedin, FaWhatsapp, FaEnvelope } from 'react-icons/fa';
import { useLang } from '../i18n/context';
import { BUILD_DATE, BUILD_YEAR, SITE } from '../lib/site';
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from '../lib/contact';
import './Footer.css';

export default function Footer() {
  const { t, otherLangHref, otherLangCode } = useLang();
  const base = import.meta.env.BASE_URL || '/portfolio/';
  const hrefLangAttr = otherLangCode === 'ms' ? 'ms-MY' : 'en';

  return (
    <footer className="footer-section">
      <div className="container footer-inner">
        <div className="footer-left">
          <div className="footer-brand">
            <span className="brand-mark mono" aria-hidden="true">{SITE.initials}</span>
            <span className="brand-name">{SITE.brand}</span>
          </div>
          <p className="footer-tagline">{t.footer.tagline}</p>
          <p className="footer-meta mono">
            {t.footer.builtWith} · {t.footer.updatedLabel}: {BUILD_DATE}
          </p>
        </div>

        <div className="footer-right">
          <div className="footer-socials">
            <a href={SITE.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub size={20} />
            </a>
            <a href={SITE.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin size={20} />
            </a>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <FaWhatsapp size={20} />
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} aria-label="Email">
              <FaEnvelope size={20} />
            </a>
          </div>

          <div className="footer-utils mono">
            <a href={otherLangHref} hrefLang={hrefLangAttr}>
              {t.footer.switchLangLabel}
            </a>
            <span aria-hidden="true">·</span>
            <a href={`${base}llms.txt`}>{t.footer.llmsLabel}</a>
          </div>

          <p className="footer-copy">
            &copy; {BUILD_YEAR} {SITE.brand}.
          </p>
        </div>
      </div>
    </footer>
  );
}
