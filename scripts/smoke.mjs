// health check for a running copy of the site, needs node 20+ and nothing else
//   npm run smoke                           checks http://localhost:4173 (after build + preview)
//   npm run smoke -- https://viduvish.dev   after a deploy, also checks the certificate,
//                                           the https redirect and the security headers
// exits 1 if anything fails, so it can run in CI too

import tls from 'node:tls';

const base = new URL(process.argv[2] || 'http://localhost:4173').origin;
const live = new URL(base).protocol === 'https:';

let failed = 0;
function check(ok, label, detail = '') {
  if (!ok) failed += 1;
  console.log(`${ok ? '  ok  ' : ' FAIL '} ${label}${!ok && detail ? ` (${detail})` : ''}`);
}
function section(title) {
  console.log(`\n${title}`);
}

async function get(path, options = {}) {
  const res = await fetch(new URL(path, base), { redirect: 'manual', ...options });
  return res;
}

// certificate and redirect

if (live) {
  section('Certificate');
  const { hostname } = new URL(base);
  const port = Number(new URL(base).port) || 443;
  const socket = await new Promise((resolve, reject) => {
    const s = tls.connect({ host: hostname, port, servername: hostname }, () => resolve(s));
    s.on('error', reject);
    s.setTimeout(10000, () => reject(new Error('timed out')));
  }).catch((err) => err);

  if (socket instanceof Error) {
    check(false, 'could connect over TLS', socket.message);
  } else {
    const cert = socket.getPeerCertificate();
    const daysLeft = Math.floor((new Date(cert.valid_to) - Date.now()) / 86400000);
    check(socket.authorized, 'certificate is trusted', String(socket.authorizationError));
    check(tls.checkServerIdentity(hostname, cert) === undefined, `certificate matches ${hostname}`);
    check(daysLeft > 14, `certificate has ${daysLeft} days left`);
    check(
      ['TLSv1.2', 'TLSv1.3'].includes(socket.getProtocol()),
      `protocol is ${socket.getProtocol()}`,
    );
    socket.end();
  }

  const plain =
    port !== 443
      ? null
      : await fetch(`http://${hostname}/`, { redirect: 'manual' }).catch((err) => err);
  if (plain) {
    const to = plain instanceof Error ? '' : plain.headers.get('location') || '';
    check(
      !(plain instanceof Error) &&
        [301, 302, 307, 308].includes(plain.status) &&
        to.startsWith('https://'),
      'http:// redirects to https://',
      plain instanceof Error ? plain.message : `${plain.status} ${to}`,
    );
  }
}

// the page

section(`Page  ${base}/`);
const home = await get('/').catch((err) => err);
if (home instanceof Error) {
  check(false, 'site can be reached', home.cause?.code || home.message);
  console.log(`\n${failed} check${failed === 1 ? '' : 's'} failed.\n`);
  process.exit(1);
}
const html = await home.text();
check(home.status === 200, 'home page answers 200', `got ${home.status}`);
check((home.headers.get('content-type') || '').includes('text/html'), 'served as html');
check(/<title>[^<]*Vidura Vishwanath/.test(html), 'title has the name in it');
check(/<meta\s+name="description"\s+content="[^"]{60,}/.test(html), 'meta description is there');
check(
  html.includes('rel="canonical" href="https://viduvish.dev/"'),
  'canonical points at viduvish.dev',
);
check(
  html.includes('property="og:image" content="https://viduvish.dev/og.jpg"'),
  'share image is set',
);
// the build prerenders the page into index.html (scripts/prerender.mjs), so it reads before and without js
check(
  html.includes('I build worlds') && html.includes('Online shop'),
  'page is prerendered into the html',
);
check(html.includes('application/ld+json'), 'has the structured data');

// everything index.html pulls in has to exist
const refs = [...html.matchAll(/(?:src|href|srcSet|srcset)="(\.?\/(?:assets\/)?[^"#\s]+)"/g)]
  .map((m) => m[1])
  .filter((ref) => ref.startsWith('./') || ref.startsWith('/assets/'));
const missing = [];
for (const ref of new Set(refs)) {
  const res = await get(ref);
  if (res.status !== 200) missing.push(`${ref} ${res.status}`);
}
check(
  refs.length > 0 && missing.length === 0,
  `all ${new Set(refs).size} linked files load`,
  missing.join(', '),
);

const script = refs.find((ref) => /assets\/index-.*\.js$/.test(ref));
if (script) {
  const js = await (await get(script)).text();
  check(js.includes('hello@viduvish.dev'), 'contact address is in the script');
  check(!js.includes('localhost:'), 'no localhost addresses in the script');
}

// the service pages: plain html built by scripts/prerender.mjs, no script

const SERVICES = [
  ['/charities', 'good causes'],
  ['/small-business-websites', 'brings in work'],
  ['/online-shops', 'online'],
  ['/web-developer-london', 'London'],
];
for (const [path, words] of SERVICES) {
  section(`Page  ${base}${path}`);
  const res = await get(path);
  const text = await res.text();
  check(res.status === 200, `${path} answers 200`, `got ${res.status}`);
  check(/<title>[^<]*Vidura Vishwanath/.test(text), 'title has the name in it');
  check(/<meta\s+name="description"\s+content="[^"]{60,}/.test(text), 'meta description is there');
  check(
    text.includes(`rel="canonical" href="https://viduvish.dev${path}"`),
    'canonical points at its own address',
  );
  check(text.includes('<h1>') && text.includes(words), 'page is prerendered into the html');
  check(text.includes('"@type":"Service"'), 'has the structured data');
  check(
    !/<script(?![^>]*(application\/ld\+json|static\.cloudflareinsights\.com))/.test(text),
    'runs no script of its own (the analytics beacon is allowed)',
  );
  const links = [...text.matchAll(/(?:src|href)="(\/assets\/[^"]+|\.\/assets\/[^"]+)"/g)].map(
    (m) => m[1],
  );
  const sets = [...text.matchAll(/(?:srcset|imagesrcset)="([^"]+)"/g)].flatMap((m) =>
    m[1].split(',').map((part) => part.trim().split(/\s+/)[0]),
  );
  const files = [...new Set([...links, ...sets])];
  const broken = [];
  for (const file of files) {
    const r = await get(file);
    if (r.status !== 200) broken.push(`${file} ${r.status}`);
  }
  check(
    files.length > 0 && broken.length === 0,
    `all ${files.length} linked files load`,
    broken.join(', '),
  );
}

// other files

section('Files');
// the site is freelance only, so the old CV is not served any more
const cv = await get('/Vidura-Gam-Hewage-CV.pdf');
check(cv.status === 404, 'the old CV address is gone (404)');

// the privacy notice and terms of business, linked from the footer
for (const page of ['/privacy', '/terms']) {
  const res = await get(page);
  const text = await res.text();
  check(res.status === 200 && text.includes('Vidura Vishwanath'), `${page} loads`);
}

const og = await get('/og.jpg');
check(
  og.status === 200 && (og.headers.get('content-type') || '').includes('image/jpeg'),
  'og.jpg is a jpeg',
);

const robots = await get('/robots.txt');
const robotsText = await robots.text();
check(
  robots.status === 200 && /Sitemap:\s*https:\/\/viduvish\.dev\/sitemap\.xml/.test(robotsText),
  'robots.txt points at the sitemap',
);
check(!/Disallow:\s*\/\s*$/m.test(robotsText), 'robots.txt does not block the whole site');

const sitemap = await get('/sitemap.xml');
const sitemapText = await sitemap.text();
check(
  sitemap.status === 200 && sitemapText.includes('<loc>https://viduvish.dev/</loc>'),
  'sitemap.xml lists the home page',
);
check(
  SERVICES.every(([path]) => sitemapText.includes(`<loc>https://viduvish.dev${path}</loc>`)),
  'sitemap.xml lists the service pages',
);

const lost = await get('/this-page-does-not-exist');
const lostText = await lost.text();
check(
  lost.status === 404 && /not found/i.test(lostText),
  'unknown address shows the 404 page with a 404 status',
  `got ${lost.status}`,
);

// headers

section('Headers (home page)');
if (!live) {
  console.log(
    '  note: vite preview ignores public/_headers, so these only pass on Cloudflare Pages',
  );
}
const h = (name) => home.headers.get(name) || '';
check(h('x-content-type-options') === 'nosniff', 'X-Content-Type-Options: nosniff');
check(h('x-frame-options').toUpperCase() === 'DENY', 'X-Frame-Options: DENY');
check(h('referrer-policy') !== '', 'Referrer-Policy is set');
check(h('permissions-policy') !== '', 'Permissions-Policy is set');
check(h('cross-origin-opener-policy') === 'same-origin', 'Cross-Origin-Opener-Policy: same-origin');
const csp = h('content-security-policy');
check(
  csp.includes("default-src 'self'") &&
    csp.includes("object-src 'none'") &&
    csp.includes("frame-ancestors 'none'"),
  'Content-Security-Policy is set',
);
check(
  !/unsafe-eval/.test(csp) && !/script-src[^;]*unsafe-inline/.test(csp),
  'CSP allows no inline or eval scripts',
);
check(h('cache-control').includes('must-revalidate'), 'page is always re-checked (Cache-Control)');
if (script) {
  check(
    (await get(script)).headers.get('cache-control')?.includes('immutable'),
    'hashed files are cached for a year',
  );
}
if (live) {
  const hsts = h('strict-transport-security');
  const age = Number((hsts.match(/max-age=(\d+)/) || [])[1] || 0);
  check(age >= 15552000, 'Strict-Transport-Security lasts at least 6 months', hsts || 'missing');
} else {
  console.log(
    '  --   HSTS, certificate and https redirect are only checked against an https address',
  );
}

console.log(
  failed === 0 ? '\nAll good.\n' : `\n${failed} check${failed === 1 ? '' : 's'} failed.\n`,
);
process.exit(failed === 0 ? 0 : 1);
