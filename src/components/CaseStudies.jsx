import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { useLang } from '../i18n/context';
import CaseSchematic from './CaseSchematic';
import './CaseStudies.css';

export default function CaseStudies() {
  const { t } = useLang();
  const w = t.work;
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleItems =
    activeFilter === 'all'
      ? w.items
      : w.items.filter((item) => item.categories.includes(activeFilter));

  return (
    <section id="work" className="section work-section" aria-labelledby="work-heading">
      <div className="container">
        <div className="work-top">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="eyebrow-badge">{w.badge}</span>
            <h2 id="work-heading">
              {w.titleLead}
              <span className="text-signal">{w.titleHighlight}</span>
            </h2>
            <p>{w.subtitle}</p>
          </div>

          <div className="filter-tabs" role="tablist" aria-label={w.badge}>
            {w.filters.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`filter-btn mono ${activeFilter === f.id ? 'active' : ''}`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="work-grid">
          {visibleItems.map((item) => (
            <article key={item.id} className="panel case-card">
              <CaseSchematic type={item.schematicType} />

              <div className="case-body">
                <div className="case-context mono">{item.context}</div>
                <h3>{item.title}</h3>

                <dl className="case-details">
                  <div>
                    <dt className="mono">{w.labels.problem}</dt>
                    <dd>{item.problem}</dd>
                  </div>
                  <div>
                    <dt className="mono">{w.labels.solution}</dt>
                    <dd>{item.solution}</dd>
                  </div>
                  <div>
                    <dt className="mono text-signal">{w.labels.result}</dt>
                    <dd>{item.result}</dd>
                  </div>
                </dl>

                <div className="case-footer">
                  <div className="case-stack">
                    {item.stack.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline case-link"
                    >
                      <span>{w.labels[item.ctaLabel] || w.labels.visitLive}</span>
                      <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
