export const WHATSAPP_NUMBER = '601127226631';
export const WHATSAPP_DISPLAY = '+60 11-2722 6631';
export const CONTACT_EMAIL = 'mnazrinnapiah@gmail.com';

export function waLink(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function buildPackageMessage(pkgTitle, template) {
  return template.replace('{package}', pkgTitle);
}

export function buildQuoteMessage({ name, company, service, timeline, message }, t) {
  const f = t.contact.fields;
  const lines = [
    t.contact.waGreeting,
    '',
    `${f.name.label}: ${name.trim()}`,
  ];
  if (company && company.trim()) {
    lines.push(`${f.company.label}: ${company.trim()}`);
  }
  lines.push(`${f.service.label}: ${service}`);
  lines.push(`${f.timeline.label}: ${timeline}`);
  lines.push(`${f.message.label}: ${message.trim()}`);
  return lines.join('\n');
}

export function mailtoLink(subject, body) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
