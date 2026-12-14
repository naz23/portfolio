import { SITE } from '../lib/site.js';
import { buildSchema } from './schema.js';

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function buildHead(lang, t) {
  const isMs = lang === 'ms';
  const canonical = isMs ? SITE.msUrl : SITE.enUrl;
  const altLocale = isMs ? 'en_MY' : 'ms_MY';
  const schemaJson = JSON.stringify(buildSchema(lang, t)).replace(/</g, '\\u003c');

  const lines = [
    `<title>${escapeAttr(t.meta.title)}</title>`,
    `<meta name="description" content="${escapeAttr(t.meta.description)}" />`,
    `<meta name="keywords" content="${escapeAttr(t.meta.keywords)}" />`,
    `<meta name="author" content="${escapeAttr(SITE.brand)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `<link rel="canonical" href="${escapeAttr(canonical)}" />`,
    `<link rel="alternate" hreflang="en" href="${escapeAttr(SITE.enUrl)}" />`,
    `<link rel="alternate" hreflang="ms-MY" href="${escapeAttr(SITE.msUrl)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeAttr(SITE.enUrl)}" />`,
    `<meta name="theme-color" content="#0b0f14" />`,
    `<meta name="geo.region" content="${escapeAttr(SITE.location.regionCode)}" />`,
    `<meta name="geo.placename" content="${escapeAttr(`${SITE.location.city}, ${SITE.location.state}, ${SITE.location.countryName}`)}" />`,
    `<meta name="geo.position" content="${escapeAttr(`${SITE.location.lat};${SITE.location.lng}`)}" />`,
    `<meta name="ICBM" content="${escapeAttr(`${SITE.location.lat}, ${SITE.location.lng}`)}" />`,
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:url" content="${escapeAttr(canonical)}" />`,
    `<meta property="og:title" content="${escapeAttr(t.meta.ogTitle)}" />`,
    `<meta property="og:description" content="${escapeAttr(t.meta.ogDescription)}" />`,
    `<meta property="og:image" content="${escapeAttr(SITE.ogImageUrl)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeAttr(t.meta.ogTitle)}" />`,
    `<meta property="og:locale" content="${escapeAttr(t.ogLocale)}" />`,
    `<meta property="og:locale:alternate" content="${escapeAttr(altLocale)}" />`,
    `<meta property="og:site_name" content="${escapeAttr(SITE.brand)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:url" content="${escapeAttr(canonical)}" />`,
    `<meta name="twitter:title" content="${escapeAttr(t.meta.ogTitle)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(t.meta.ogDescription)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(SITE.ogImageUrl)}" />`,
  ];

  if (SITE.googleSiteVerification) {
    lines.push(`<meta name="google-site-verification" content="${escapeAttr(SITE.googleSiteVerification)}" />`);
  }

  lines.push(`<script type="application/ld+json">${schemaJson}</script>`);
  return lines.join('\n  ');
}
