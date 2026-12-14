import { ArrowUpRight, FileText } from 'lucide-react';
import { useLang } from '../i18n/context';
import favoriotLogo from '../assets/logos/favoriot.png';
import nzprintflowLogo from '../assets/logos/nzprintflow.png';
import umLogo from '../assets/logos/um.png';
import './ProofStrip.css';

function BrandMark({ id, name }) {
  if (id === 'favoriot') {
    return (
      <img
        src={favoriotLogo}
        alt={`${name} logo`}
        width="38"
        height="38"
        className="proof-logo proof-logo-round"
      />
    );
  }
  if (id === 'nzprintflow') {
    return (
      <img
        src={nzprintflowLogo}
        alt={`${name} logo`}
        width="38"
        height="38"
        className="proof-logo"
      />
    );
  }
  if (id === 'um') {
    return (
      <img
        src={umLogo}
        alt={`${name} crest`}
        width="38"
        height="38"
        className="proof-logo"
      />
    );
  }
  return (
    <div className="proof-icon-box research" aria-hidden="true">
      <FileText size={20} strokeWidth={2} />
    </div>
  );
}

export default function ProofStrip() {
  const { t } = useLang();

  return (
    <section className="proof-section" aria-label={t.proof.label}>
      <div className="container">
        <div className="proof-header mono">{t.proof.label}</div>
        <div className="proof-grid">
          {t.proof.items.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="panel proof-item"
            >
              <BrandMark id={item.id} name={item.name} />
              <div className="proof-copy">
                <div className="proof-name">
                  <span>{item.name}</span>
                  <ArrowUpRight size={14} className="proof-arrow" aria-hidden="true" />
                </div>
                <div className="proof-detail">{item.detail}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
