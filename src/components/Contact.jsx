import { useState, useEffect } from 'react';
import { MessageSquare, Mail, Copy, Check, MapPin, ArrowUpRight } from 'lucide-react';
import { useLang } from '../i18n/context';
import { SITE } from '../lib/site';
import {
  CONTACT_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
  buildQuoteMessage,
  mailtoLink,
  waLink,
} from '../lib/contact';
import './Contact.css';

export default function Contact() {
  const { t } = useLang();
  const c = t.contact;

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(c.fields.service.options[0]);
  const [timeline, setTimeline] = useState(c.fields.timeline.options[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handler = (event) => {
      if (event.detail) setService(event.detail);
    };
    window.addEventListener('portfolio:select-service', handler);
    return () => window.removeEventListener('portfolio:select-service', handler);
  }, []);

  const validateAndBuild = () => {
    if (!name.trim()) {
      setError(c.validation.nameRequired);
      return null;
    }
    if (!message.trim()) {
      setError(c.validation.messageRequired);
      return null;
    }
    setError('');
    return buildQuoteMessage({ name, company, service, timeline, message }, t);
  };

  const handleWhatsApp = (e) => {
    e.preventDefault();
    const text = validateAndBuild();
    if (!text) return;
    window.open(waLink(text), '_blank', 'noopener,noreferrer');
  };

  const handleEmail = () => {
    const text = validateAndBuild();
    if (!text) return;
    window.location.href = mailtoLink(`${c.emailSubjectPrefix}: ${service}`, text);
  };

  const handleCopy = async () => {
    const text = validateAndBuild();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback: focus summary if clipboard is blocked
    }
  };

  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow-badge">{c.badge}</span>
          <h2 id="contact-heading">
            {c.titleLead}
            <span className="text-signal">{c.titleHighlight}</span>
          </h2>
          <p>{c.subtitle}</p>
        </div>

        <div className="contact-grid">
          <form className="panel contact-form" onSubmit={handleWhatsApp} noValidate>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="quote-name">{c.fields.name.label} *</label>
                <input
                  id="quote-name"
                  type="text"
                  required
                  placeholder={c.fields.name.placeholder}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="quote-company">{c.fields.company.label}</label>
                <input
                  id="quote-company"
                  type="text"
                  placeholder={c.fields.company.placeholder}
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="quote-service">{c.fields.service.label}</label>
                <select
                  id="quote-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                >
                  {c.fields.service.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="quote-timeline">{c.fields.timeline.label}</label>
                <select
                  id="quote-timeline"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                >
                  {c.fields.timeline.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="quote-message">{c.fields.message.label} *</label>
              <textarea
                id="quote-message"
                rows="4"
                required
                placeholder={c.fields.message.placeholder}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            {error && (
              <div className="form-error mono" role="alert">
                {error}
              </div>
            )}

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                <MessageSquare size={17} />
                <span>{c.actions.whatsapp}</span>
              </button>
              <button type="button" onClick={handleEmail} className="btn btn-outline">
                <Mail size={17} />
                <span>{c.actions.email}</span>
              </button>
              <button type="button" onClick={handleCopy} className="btn btn-outline">
                {copied ? <Check size={17} /> : <Copy size={17} />}
                <span>{copied ? c.actions.copied : c.actions.copy}</span>
              </button>
            </div>
          </form>

          <aside className="panel contact-aside">
            <h3>{c.directTitle}</h3>
            <p className="aside-note">{c.directNote}</p>

            <div className="direct-list">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="direct-item"
              >
                <span className="mono direct-label">WhatsApp</span>
                <span className="direct-value">
                  {WHATSAPP_DISPLAY} <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </a>

              <a href={`mailto:${CONTACT_EMAIL}`} className="direct-item">
                <span className="mono direct-label">Email</span>
                <span className="direct-value">
                  {CONTACT_EMAIL} <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </a>

              <div className="direct-item">
                <span className="mono direct-label">
                  <MapPin size={12} aria-hidden="true" /> {c.locationLabel}
                </span>
                <span className="direct-value">{c.locationValue}</span>
              </div>
            </div>

            <div className="aside-profiles">
              <a href={SITE.links.github} target="_blank" rel="noopener noreferrer" className="tag">
                GitHub
              </a>
              <a href={SITE.links.linkedin} target="_blank" rel="noopener noreferrer" className="tag">
                LinkedIn
              </a>
              <a href={SITE.links.researchgate} target="_blank" rel="noopener noreferrer" className="tag">
                ResearchGate
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
