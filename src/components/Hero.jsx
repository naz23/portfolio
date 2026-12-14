import { ArrowRight, BrainCircuit, Cpu, Globe } from 'lucide-react';
import { useLang } from '../i18n/context';
import './Hero.css';

const pillarIcons = {
  ai: BrainCircuit,
  iot: Cpu,
  web: Globe,
};

export default function Hero() {
  const { t } = useLang();
  const h = t.hero;

  return (
    <section id="top" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-status mono">
            <span className="status-led" aria-hidden="true"></span>
            <span>{h.eyebrow}</span>
          </div>

          <h1 className="hero-title">
            {h.titleLead}
            <span className="text-signal">{h.titleHighlight}</span>
          </h1>

          <p className="hero-subtitle">{h.subtitle}</p>

          <ul className="hero-pillars" aria-label="Core service areas">
            {h.pillars.map((pillar) => {
              const Icon = pillarIcons[pillar.id];
              return (
                <li key={pillar.id} className="pillar-chip mono">
                  <Icon size={15} aria-hidden="true" />
                  <span>{pillar.label}</span>
                </li>
              );
            })}
          </ul>

          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              <span>{h.primaryCta}</span>
              <ArrowRight size={17} />
            </a>
            <a href="#work" className="btn btn-outline">
              {h.secondaryCta}
            </a>
          </div>
        </div>

        <aside className="panel blueprint-card" aria-label={h.diagram.header}>
          <div className="blueprint-header">
            <span className="mono blueprint-title">{h.diagram.header}</span>
            <span className="eyebrow-badge">{h.diagram.status}</span>
          </div>

          <div className="blueprint-flow">
            {h.diagram.nodes.map((node, index) => (
              <div key={node.code} className="blueprint-step">
                <div className={`blueprint-node tone-${node.tone}`}>
                  <span className="node-code mono">{node.code}</span>
                  <div className="node-body">
                    <div className="node-title">{node.title}</div>
                    <div className="node-sub mono">{node.sub}</div>
                  </div>
                </div>
                {index < h.diagram.nodes.length - 1 && (
                  <div className="bus-connector" aria-hidden="true">
                    <span className="bus-line"></span>
                    <span className="bus-packet"></span>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="blueprint-footer mono">
            <span>{h.diagram.footerLeft}</span>
            <span className="text-signal">{h.diagram.footerRight}</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
