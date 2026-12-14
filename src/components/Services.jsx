import { BrainCircuit, Cpu, Globe, Check } from 'lucide-react';
import { useLang } from '../i18n/context';
import './Services.css';

const pillarIcons = {
  ai: BrainCircuit,
  iot: Cpu,
  web: Globe,
};

export default function Services() {
  const { t } = useLang();
  const s = t.services;

  return (
    <section id="services" className="section services-section" aria-labelledby="services-heading">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow-badge">{s.badge}</span>
          <h2 id="services-heading">
            {s.titleLead}
            <span className="text-signal">{s.titleHighlight}</span>
          </h2>
          <p>{s.subtitle}</p>
        </div>

        <div className="services-grid">
          {s.items.map((svc) => {
            const Icon = pillarIcons[svc.id];
            return (
              <article key={svc.id} className="panel service-card">
                <div className="service-card-top">
                  <span className="service-code mono">{svc.code}</span>
                  <div className="service-icon">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                </div>

                <h3>{svc.title}</h3>
                <p className="service-outcome">{svc.outcome}</p>

                <ul className="service-list">
                  {svc.deliverables.map((item, idx) => (
                    <li key={idx}>
                      <Check size={15} className="list-check" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="service-stack">
                  {svc.stack.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="secondary-strip panel">
          <span className="secondary-label mono">{s.secondaryLabel}</span>
          <div className="secondary-chips">
            {s.secondary.map((item) => (
              <span key={item} className="tag">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
