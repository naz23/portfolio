import { Check, MessageSquare } from 'lucide-react';
import { useLang } from '../i18n/context';
import { waLink, buildPackageMessage } from '../lib/contact';
import './Packages.css';

const PACKAGE_TO_SERVICE_INDEX = {
  discovery: 5,
  website: 3,
  webapp: 2,
  aiot: 4,
  retainer: 4,
};

export default function Packages() {
  const { t } = useLang();
  const p = t.packages;

  const selectInContact = (pkgId) => {
    const idx = PACKAGE_TO_SERVICE_INDEX[pkgId] ?? 0;
    const serviceLabel = t.contact.fields.service.options[idx];
    if (serviceLabel) {
      window.dispatchEvent(new CustomEvent('portfolio:select-service', { detail: serviceLabel }));
    }
  };

  return (
    <section id="packages" className="section packages-section" aria-labelledby="packages-heading">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow-badge">{p.badge}</span>
          <h2 id="packages-heading">
            {p.titleLead}
            <span className="text-signal">{p.titleHighlight}</span>
          </h2>
          <p>{p.subtitle}</p>
        </div>

        <div className="packages-grid">
          {p.items.map((pkg) => {
            const isFlagship = pkg.id === 'aiot';
            const waHref = waLink(buildPackageMessage(pkg.title, p.waTemplate));

            return (
              <article
                key={pkg.id}
                className={`panel package-card ${isFlagship ? 'flagship' : ''}`}
              >
                <div className="package-top">
                  <span className={`eyebrow-badge ${isFlagship ? '' : 'amber'}`}>{pkg.tag}</span>
                </div>

                <h3>{pkg.title}</h3>
                <p className="package-for mono">{pkg.forWho}</p>
                <p className="package-desc">{pkg.description}</p>

                <ul className="package-list">
                  {pkg.deliverables.map((item, idx) => (
                    <li key={idx}>
                      <Check size={15} className="list-check" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="package-actions">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn ${isFlagship ? 'btn-primary' : 'btn-outline'} package-btn`}
                  >
                    <MessageSquare size={16} />
                    <span>{p.ctaLabel}</span>
                  </a>
                  <a
                    href="#contact"
                    className="package-form-link mono"
                    onClick={() => selectInContact(pkg.id)}
                  >
                    {p.formFallbackLabel}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
