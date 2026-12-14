import { Briefcase, GraduationCap, ExternalLink, CheckCircle2, FileText } from 'lucide-react';
import { useLang } from '../i18n/context';
import './About.css';

export default function About() {
  const { t } = useLang();
  const a = t.about;

  return (
    <section id="about" className="section about-section" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow-badge">{a.badge}</span>
          <h2 id="about-heading">
            {a.titleLead}
            <span className="text-signal">{a.titleHighlight}</span>
          </h2>
        </div>

        {/* GEO Answer-First Summary + Key Facts */}
        <div className="about-overview-grid">
          <aside className="panel in-short-card">
            <span className="eyebrow-badge">{a.inShortLabel}</span>
            <p className="in-short-text">{a.inShort}</p>
          </aside>

          <dl className="panel facts-card">
            {a.facts.map((fact) => (
              <div key={fact.label} className="fact-row">
                <dt className="mono">{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <h3 className="about-subhead">
          <Briefcase size={18} className="text-signal" aria-hidden="true" />
          <span>{a.experienceTitle}</span>
        </h3>

        <div className="exp-grid">
          {a.experience.map((exp) => (
            <article key={exp.org} className="panel exp-card">
              <div className="exp-head">
                <div>
                  <h4>{exp.role}</h4>
                  <a
                    href={exp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="exp-org"
                  >
                    <span>{exp.org}</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                </div>
                <span className="tag">{exp.period}</span>
              </div>

              <ul className="exp-points">
                {exp.points.map((pt, idx) => (
                  <li key={idx}>
                    <CheckCircle2 size={15} className="list-check" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <h3 className="about-subhead">
          <GraduationCap size={18} className="text-signal" aria-hidden="true" />
          <span>{a.educationTitle}</span>
        </h3>

        <div className="creds-grid">
          {a.credentials.map((cred) => (
            <article key={cred.title} className="panel cred-card">
              <div className="cred-issuer mono">{cred.issuer}</div>
              <h4>{cred.title}</h4>
              <p>{cred.detail}</p>
              {cred.url && (
                <a
                  href={cred.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cred-link mono"
                >
                  <FileText size={13} aria-hidden="true" />
                  <span>{cred.urlLabel || 'IEEE / Research'}</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
