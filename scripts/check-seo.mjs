import fs from 'node:fs/promises';
import path from 'node:path';

const distDir = path.join(process.cwd(), 'dist');
const errors = [];

function check(cond, msg) {
  if (!cond) errors.push(msg);
}

const targets = [
  {
    file: path.join(distDir, 'index.html'),
    lang: 'en',
    canonical: 'https://naz23.github.io/portfolio/',
    expectedBodyTerms: ['Naz Medan Resources', 'NZPrintFlow', 'Favoriot', 'Shah Alam', 'AI Integration'],
  },
  {
    file: path.join(distDir, 'ms', 'index.html'),
    lang: 'ms-MY',
    canonical: 'https://naz23.github.io/portfolio/ms/',
    expectedBodyTerms: ['Naz Medan Resources', 'NZPrintFlow', 'Favoriot', 'Shah Alam', 'Integrasi AI'],
  },
];

for (const target of targets) {
  const html = await fs.readFile(target.file, 'utf8');
  const label = path.relative(distDir, target.file);

  check(html.includes(`<html lang="${target.lang}">`), `${label}: expected <html lang="${target.lang}">`);

  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  check(Boolean(titleMatch), `${label}: missing <title>`);
  if (titleMatch) {
    const cleanTitle = titleMatch[1].replace(/&amp;/g, '&');
    check(cleanTitle.length <= 60, `${label}: title too long (${cleanTitle.length}c)`);
  }

  const descMatch = html.match(/<meta name="description" content="([^"]+)"/);
  check(Boolean(descMatch), `${label}: missing meta description`);
  if (descMatch) {
    const len = descMatch[1].length;
    check(len >= 120 && len <= 160, `${label}: description length ${len} not in 120..160`);
  }

  check(
    html.includes(`<link rel="canonical" href="${target.canonical}" />`),
    `${label}: missing or wrong canonical`
  );

  for (const hreflang of ['hreflang="en"', 'hreflang="ms-MY"', 'hreflang="x-default"']) {
    check(html.includes(hreflang), `${label}: missing ${hreflang}`);
  }

  for (const geo of ['geo.region', 'geo.placename', 'geo.position', 'ICBM', 'og:image', 'twitter:card']) {
    check(html.includes(geo), `${label}: missing ${geo}`);
  }

  const h1Matches = html.match(/<h1[\s>]/g) || [];
  check(h1Matches.length === 1, `${label}: expected exactly 1 <h1>, found ${h1Matches.length}`);

  const imgTags = html.match(/<img\b[^>]*>/gi) || [];
  for (const tag of imgTags) {
    check(/\balt="[^"]+"/i.test(tag), `${label}: <img> missing non-empty alt attribute (${tag})`);
  }

  // Strip scripts & styles to verify what a non-JS crawler (e.g., GPTBot) reads
  const plainText = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');

  for (const term of target.expectedBodyTerms) {
    check(plainText.includes(term), `${label}: non-JS plain text missing "${term}"`);
  }

  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  check(Boolean(ldMatch), `${label}: missing JSON-LD script`);
  if (ldMatch) {
    try {
      const parsed = JSON.parse(ldMatch[1]);
      const graph = parsed['@graph'] || [];
      const types = new Set(graph.map((n) => n['@type']));
      for (const reqType of ['WebSite', 'ProfilePage', 'Person', 'ProfessionalService', 'ItemList', 'ScholarlyArticle', 'FAQPage']) {
        check(types.has(reqType), `${label}: JSON-LD @graph missing ${reqType}`);
      }
      const faqNode = graph.find((n) => n['@type'] === 'FAQPage');
      const summaryCount = (html.match(/<summary/g) || []).length;
      check(
        faqNode && Array.isArray(faqNode.mainEntity) && faqNode.mainEntity.length === summaryCount,
        `${label}: FAQPage mainEntity (${faqNode?.mainEntity?.length}) must match visible <summary> count (${summaryCount})`
      );
    } catch (err) {
      errors.push(`${label}: invalid JSON-LD (${err.message})`);
    }
  }
}

const sitemap = await fs.readFile(path.join(distDir, 'sitemap.xml'), 'utf8');
check(sitemap.includes('https://naz23.github.io/portfolio/'), 'sitemap.xml missing EN URL');
check(sitemap.includes('https://naz23.github.io/portfolio/ms/'), 'sitemap.xml missing MS URL');

const robots = await fs.readFile(path.join(distDir, 'robots.txt'), 'utf8');
check(robots.includes('GPTBot') && robots.includes('Sitemap:'), 'robots.txt missing expected directives');

const llms = await fs.readFile(path.join(distDir, 'llms.txt'), 'utf8');
check(llms.includes('NZPrintFlow') && llms.includes('Shah Alam'), 'llms.txt missing core facts');

if (errors.length > 0) {
  console.error('SEO/GEO check failed:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

console.log('SEO/GEO check passed: both EN and MS prerendered pages, JSON-LD @graph, sitemap.xml, robots.txt, and llms.txt verified.');
