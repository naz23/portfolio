import { ChevronDown } from 'lucide-react';
import { useLang } from '../i18n/context';
import './FAQ.css';

export default function FAQ() {
  const { t } = useLang();
  const f = t.faq;

  return (
    <section id="faq" className="section faq-section" aria-labelledby="faq-heading">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow-badge">{f.badge}</span>
          <h2 id="faq-heading">
            {f.titleLead}
            <span className="text-signal">{f.titleHighlight}</span>
          </h2>
          <p>{f.subtitle}</p>
        </div>

        <div className="faq-list">
          {f.items.map((item, idx) => (
            <details key={idx} className="panel faq-item" open={idx === 0}>
              <summary className="faq-summary">
                <span>{item.q}</span>
                <ChevronDown size={18} className="faq-chevron" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
