import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr');
const SITEMAP_PATH = path.join(ROOT_DIR, 'public', 'sitemap.xml');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');

function extractRoutesFromSitemap(xmlContent) {
  const matches = [...xmlContent.matchAll(/<loc>\s*https?:\/\/[^/]+([^<]*)\s*<\/loc>/gi)];
  const routes = matches.map((m) => {
    const raw = (m[1] || '/').trim();
    return raw === '' ? '/' : raw;
  });
  return [...new Set(routes)];
}

function stripFallbackSeoTags(headHtml) {
  return headHtml
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta\s+name=["']description["'][\s\S]*?\/>\s*/i, '')
    .replace(/<meta\s+property=["']og:type["'][\s\S]*?\/>\s*/i, '')
    .replace(/<meta\s+property=["']og:site_name["'][\s\S]*?\/>\s*/i, '')
    .replace(/<meta\s+property=["']og:title["'][\s\S]*?\/>\s*/i, '')
    .replace(/<meta\s+property=["']og:description["'][\s\S]*?\/>\s*/i, '')
    .replace(/<meta\s+property=["']og:url["'][\s\S]*?\/>\s*/i, '')
    .replace(/<meta\s+property=["']og:image["'][\s\S]*?\/>\s*/i, '')
    .replace(/<meta\s+name=["']twitter:card["'][\s\S]*?\/>\s*/i, '');
}

async function prerender() {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error(`Missing built template at ${TEMPLATE_PATH}`);
  }

  const templateHtml = fs.readFileSync(TEMPLATE_PATH, 'utf-8');
  const sitemapXml = fs.readFileSync(SITEMAP_PATH, 'utf-8');
  const routes = extractRoutesFromSitemap(sitemapXml);

  const serverEntryPath = path.join(SSR_DIR, 'entry-server.js');
  const { render } = await import(pathToFileURL(serverEntryPath).href);

  let renderedCount = 0;

  for (const route of routes) {
    const { html: appHtml, helmet } = render(route);

    const helmetTags = [
      helmet?.title?.toString() || '',
      helmet?.meta?.toString() || '',
      helmet?.link?.toString() || '',
      helmet?.script?.toString() || '',
    ]
      .filter(Boolean)
      .join('\n    ');

    const cleanedTemplate = stripFallbackSeoTags(templateHtml);
    const pageHtml = cleanedTemplate
      .replace('</head>', `    ${helmetTags}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    const targetFile =
      route === '/'
        ? path.join(DIST_DIR, 'index.html')
        : path.join(DIST_DIR, route.replace(/^\/+/, ''), 'index.html');

    fs.mkdirSync(path.dirname(targetFile), { recursive: true });
    fs.writeFileSync(targetFile, pageHtml, 'utf-8');
    renderedCount += 1;
  }

  fs.rmSync(SSR_DIR, { recursive: true, force: true });
  console.log(`Prerendered ${renderedCount} routes from public/sitemap.xml into dist/.`);
}

prerender().catch((err) => {
  console.error('Prerendering failed:', err);
  process.exit(1);
});
