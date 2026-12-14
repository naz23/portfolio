import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');
const serverEntryPath = path.join(ssrDir, 'entry-server.js');

const template = await fs.readFile(templatePath, 'utf8');
const { render } = await import(pathToFileURL(serverEntryPath).href);

const pages = [
  { lang: 'en', outFile: path.join(distDir, 'index.html') },
  { lang: 'ms', outFile: path.join(distDir, 'ms', 'index.html') },
];

for (const page of pages) {
  const { html, head, htmlLang } = render(page.lang);
  let output = template.replace('lang="<!--app-lang-->"', `lang="${htmlLang}"`);
  output = output.replace(
    /<!--app-head-start-->[\s\S]*?<!--app-head-end-->/,
    head
  );
  output = output.replace('<!--app-html-->', html);

  await fs.mkdir(path.dirname(page.outFile), { recursive: true });
  await fs.writeFile(page.outFile, output, 'utf8');
  console.log(`Prerendered ${page.lang} -> ${path.relative(rootDir, page.outFile)}`);
}

const buildDate = new Date().toISOString().slice(0, 10);
const enUrl = 'https://naz23.github.io/portfolio/';
const msUrl = 'https://naz23.github.io/portfolio/ms/';

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${enUrl}</loc>
    <lastmod>${buildDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="ms-MY" href="${msUrl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}" />
  </url>
  <url>
    <loc>${msUrl}</loc>
    <lastmod>${buildDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="ms-MY" href="${msUrl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}" />
  </url>
</urlset>
`;

await fs.writeFile(path.join(distDir, 'sitemap.xml'), sitemap, 'utf8');
console.log('Generated dist/sitemap.xml');

await fs.rm(ssrDir, { recursive: true, force: true });
console.log('Cleaned dist-ssr');
