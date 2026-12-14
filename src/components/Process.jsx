import { ArrowRight } from 'lucide-react';
import { useLang } from '../i18n/context';
import './Process.css';

export default function Process() {
  const { t } = useLang();
  const pr = t.process;

  return (
    <section id="process" className="section process-section" aria-labelledby="process-heading">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow-badge">{pr.badge}</span>
          <h2 id="process-heading">
            {pr.titleLead}
            <span className="text-signal">{pr.titleHighlight}</span>
          </h2>
          <p>{pr.subtitle}</p>
        </div>

        <div className="process-grid">
          {pr.steps.map((step, index) => (
            <div key={step.num} className="panel process-card">
              <div className="process-top">
                <span className="process-num mono">{step.num}</span>
                {index < pr.steps.length - 1 && (
                  <ArrowRight size={16} className="process-arrow" aria-hidden="true" />
                )}
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <div className="process-deliverable mono">{step.deliverable}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
