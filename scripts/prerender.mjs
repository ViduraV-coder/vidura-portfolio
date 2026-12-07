// runs after `vite build` (npm run build), with the server build of the app:
// 1. renders the home page to html and puts it inside <div id="root"> in dist/index.html, so the first
//    paint doesn't wait for the script
// 2. writes the three service pages (dist/charities.html and so on) from the service.html template, as
//    plain html with no script, then deletes the template
// fails the build if anything is off, so a half-made page is never deployed
import { copyFileSync, existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const out = resolve('node_modules/.prerender');
const dist = resolve('dist');
const EMPTY = '<div id="root"></div>';

const esc = (text) =>
  String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

// width and height of a webp, read from its header (VP8, VP8L or VP8X). used for the screenshot scroll
function webpSize(file) {
  const b = readFileSync(file);
  if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WEBP') {
    throw new Error(`${file} is not a webp`);
  }
  const kind = b.toString('ascii', 12, 16);
  if (kind === 'VP8X') return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
  if (kind === 'VP8L') {
    const bits = b.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  if (kind === 'VP8 ')
    return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
  throw new Error(`${file}: unknown webp kind ${kind}`);
}

// a built file by its url, from dist or, for pictures only the server build imported, its own assets
function builtFile(url) {
  const name = url.replace(/^\.?\//, '');
  const inDist = resolve(dist, name);
  if (existsSync(inDist)) return inDist;
  const inServer = resolve(out, name);
  if (existsSync(inServer)) return inServer;
  throw new Error(`${url} was not built`);
}

function serviceHead(page, pictures, sizes) {
  const image = 'https://viduvish.dev/og.jpg';
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${page.url}#service`,
        name: page.serviceName,
        description: page.description,
        url: page.url,
        serviceType: 'Web design and development',
        provider: { '@id': 'https://viduvish.dev/#service' },
        // the uk first, then anywhere: prices outside the uk are quoted after the call
        areaServed: [
          { '@type': 'Country', name: 'United Kingdom' },
          { '@type': 'Place', name: 'Worldwide' },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://viduvish.dev/' },
          { '@type': 'ListItem', position: 2, name: page.label, item: page.url },
        ],
      },
    ],
  };
  const tags = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<meta name="theme-color" content="${page.themeColor}" />`,
    `<link rel="canonical" href="${page.url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${page.url}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:image" content="${image}" />`,
    // the painting is the biggest thing on screen, so it is asked for before the css is read
    `<link rel="preload" as="image" type="image/webp" fetchpriority="high" imagesrcset="${pictures.full.srcSet}" imagesizes="${sizes.full}" media="(min-width: 701px)" />`,
    `<link rel="preload" as="image" type="image/webp" fetchpriority="high" imagesrcset="${pictures.phone.srcSet}" imagesizes="${sizes.phone}" media="(max-width: 700px)" />`,
    `<script type="application/ld+json">${JSON.stringify(ld).replaceAll('<', '\\u003c')}</script>`,
  ];
  return tags.join('\n    ');
}

try {
  const server = await import(pathToFileURL(resolve(out, 'entry-server.js')).href);

  // the home page
  const page = resolve(dist, 'index.html');
  const html = server.render();
  if (!html.includes('id="top"') && !html.includes('<main')) {
    throw new Error('the rendered page looks empty');
  }
  const index = readFileSync(page, 'utf8');
  if (!index.includes(EMPTY)) throw new Error(`${EMPTY} not found in dist/index.html`);
  writeFileSync(page, index.replace(EMPTY, `<div id="root">${html}</div>`));
  console.log(`prerender: ${Math.round(html.length / 1024)} KB of html put into dist/index.html`);

  // the service pages
  const templateFile = resolve(dist, 'service.html');
  const template = readFileSync(templateFile, 'utf8');
  if (!template.includes(EMPTY) || !template.includes('<!--service-head-->')) {
    throw new Error('dist/service.html is missing its placeholders');
  }
  // the service pages run no script of their own. the only one allowed is the cloudflare analytics
  // beacon, which vite.config.js adds to every page when VITE_CF_ANALYTICS_TOKEN is set (as on cloudflare)
  if (/<script(?![^>]*(application\/ld\+json|static\.cloudflareinsights\.com))/.test(template)) {
    throw new Error('dist/service.html has a script in it, the service pages should run none');
  }
  const imageSize = (url) => webpSize(builtFile(url));
  const copied = new Set();

  for (const p of server.SERVICE_PAGES) {
    const { html: body, pictures, sizes } = server.renderService(p.key, imageSize);
    for (const must of [p.heading[1], 'sv-paint', 'sv-foot', p.packages[0].name]) {
      if (!body.includes(must)) throw new Error(`${p.file} is missing "${must}"`);
    }
    const head = serviceHead(p, pictures, sizes);
    const full = template
      .replace(/\s*<!-- template[\s\S]*?-->/, '')
      .replace('<!--service-head-->', head)
      .replace(EMPTY, `<div id="root">${body}</div>`);

    // pictures only the service pages use were built by the server build, so they are copied over
    for (const [, url] of full.matchAll(/["\s,(](\/assets\/[^"\s,)]+)/g)) {
      const target = resolve(dist, url.slice(1));
      if (existsSync(target)) continue;
      copyFileSync(builtFile(url), target);
      copied.add(url);
    }
    writeFileSync(resolve(dist, p.file), full);
    console.log(`prerender: dist/${p.file} (${Math.round(full.length / 1024)} KB)`);
  }
  rmSync(templateFile);
  console.log(`prerender: ${copied.size} pictures copied from the server build`);
} catch (error) {
  console.error('\nprerender failed:', error);
  process.exit(1);
} finally {
  rmSync(out, { recursive: true, force: true });
}
