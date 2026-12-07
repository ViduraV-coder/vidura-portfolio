# Vidura Vishwanath - Portfolio

[![CI](https://github.com/ViduraV-coder/vidura-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/ViduraV-coder/vidura-portfolio/actions/workflows/ci.yml)

My portfolio. It's one long page that starts in a painted night room, goes down through Work,
Services, Toolkit and Journey, and ends at sunrise over the city. I'm a freelance web developer in
London building websites for small businesses and charities, and this is where clients can see what
I've built, what it costs and how to get in touch.

Live at <https://viduvish.dev>

![Link preview of the site](public/og.jpg)

## What's on the page

- Hero: a painted, lamplit attic with animated lights and a "Book a free 15-minute call" button. The
  underline in the heading draws itself and the green dot in the badge pulses
- About: a short intro with an animated portrait
- Work: six projects, for clients in the UK and Sri Lanka, with real screenshots that scroll on
  hover, a list of what I delivered on each and what it did for the client, a few numbers and a
  client quote. On tablets and
  phones (1000px and narrower) the projects become one row you swipe through, with arrows and a
  counter, so the page doesn't get longer as I add more
- Services: packages with "from" prices (starter site, business site, online shop, bigger builds and
  a monthly care plan), how a project runs in four steps, the payment terms (no VAT, I'm not VAT
  registered) and a short FAQ
- Toolkit: the five areas I work in (frontend, backend, cloud and tooling, motion and 3D, CMS and
  integrations), each as an arched card with its own animated scene. On phones the arches stand in
  one row you swipe through, like the work cards
- Journey: four short stops, study to freelance, as a timeline that draws itself as you scroll
- Good causes: charities and volunteer groups get 20% off every package. Three short steps and two
  buttons, one to book a call and one that opens an email already set up for a charity enquiry
- Contact: book a call, a short enquiry form (it opens your own email app with the answers filled
  in, nothing is sent to a server), copy my email, GitHub and LinkedIn

Three service pages go into more detail, each with its own painted scene: `/charities` (a dusk
village with lanterns rising), `/small-business-websites` (a high street at blue hour) and
`/online-shops` (a night market in the rain). They are plain HTML and CSS with no script, built from
the same data as the home page, so a price changed in `src/data/site.js` changes there too.

There's also a privacy notice (`/privacy`), terms of business (`/terms`), a custom 404 page,
`robots.txt`, `sitemap.xml`, a link preview image and structured data (JSON-LD: me as a person, and
the business with its prices). The build prerenders the whole page into `index.html`, so it shows
before the script arrives and reads fine with JavaScript off. It works from 320px phones up to 4K and
5K screens, and it respects "reduce motion". On wide screens with a mouse there's also a small amber
cursor (`src/components/Cursor.jsx`). Touch screens, narrow windows and reduced motion keep the normal
one.

## Built with

- React 18 and Vite
- Tailwind CSS v4, plus a little plain CSS for keyframes and the painted scenery
- Three.js for the firefly layer (lazy loaded, only where WebGL is real)
- GSAP and ScrollTrigger for scroll reveals and the Journey road (lazy loaded)
- A Cloudflare Worker with static assets for hosting, with caching and security headers from
  `public/_headers`

## Running it

You need Node 20.19 or newer.

```bash
npm install
npm run dev            # dev server at http://localhost:5173
npm run build          # production build into dist/, with the page prerendered into index.html
npm run preview        # serves dist/ at http://localhost:4173
npm run lint           # eslint
npm run format:check   # prettier check (npm run format fixes it)
npm run smoke          # health check of a running copy, see Deploying
```

### Settings

Both are optional, the site works with neither. Put them in a `.env` file (git ignores it) or add
them as build variables on the Cloudflare Worker (Settings, Builds, Variables and secrets). They're
read at build time, so changing one needs a redeploy.

- `VITE_BOOKING_URL`: where the "Book a 15-minute call" buttons go. It has to start with
  `https://`. The default is my Calendly page, set in `src/data/site.js`.
- `VITE_CF_ANALYTICS_TOKEN`: Cloudflare Web Analytics token. It adds Cloudflare's small cookie-free
  beacon script. Without it there's no analytics script at all.

Both values end up in the page, so they're not secrets. If a value fails the checks it's ignored
and the build prints a warning.

## Project layout

```
index.html           title, description, link preview tags, JSON-LD
service.html         template for the three service pages (filled in by scripts/prerender.mjs)
art/services/        the painted service-page scenes as svg, the source for their webp pictures
public/              copied as they are to the site root
  404.html             the not-found page
  privacy.html         the privacy notice (/privacy)
  terms.html           terms of business (/terms)
  robots.txt           crawler rules and the sitemap address
  sitemap.xml          the sitemap
  _headers             caching and security headers (read by Cloudflare)
  favicon.svg, og.jpg
scripts/prerender.mjs  puts the server-rendered page into dist/index.html after the build, and
                       writes the service pages (dist/charities.html and the other two)
scripts/render-scenes.mjs  turns art/services/*.svg into the webp pictures (see Changing things)
scripts/smoke.mjs    post-deploy health check (files, headers, certificate)
src/
  data/                all the words and numbers, start here (site, work, results, journey, toolkit ...)
  components/          one file per section, plus cards, small ui pieces and the painted scenes (art/)
  hooks/               scroll, motion, lazy picture loading, clipboard and media-query hooks
  lib/motion.js        loads GSAP + ScrollTrigger after the first scroll or key press
  entry-server.jsx     renders the page to html at build time (used by scripts/prerender.mjs)
  styles/              Tailwind setup, keyframes, scenery and responsive rules
  assets/              painted images (webp), project screenshots (shots/) and bundled fonts
```

## Changing things

- Text, links, email, booking page: `src/data/site.js`
- Projects: `src/data/work.js`. Each one has a `delivered` list and a `result` slot. Leave `result`
  as `null` until a client confirms a number, then put in a short line like `'Orders up 40%'`.
  A site that is still being built can have a `wip` line (WillPower Alliance has one), which adds a
  "Work in progress" marker to its card. Delete the line once the site is finished.
- Prices, packages, how-it-works steps and the FAQ: `COPY.services` in `src/data/site.js`
- Numbers under the projects: `src/data/results.js`
- Screenshots: `src/assets/shots/<slug>.webp`, named after the project's slug in `work.js`
  (`st-anthonys`, `purehydro`, `fletching`, `imedra`, `natyadarshitha`, `willpower`). Use the whole
  home page as one tall picture, about 1440px wide. The card scrolls through it on hover. Phones
  get a 640px-wide copy from `src/assets/shots/phone/<slug>.webp` if there is one; make it again
  when the big one changes.
- Testimonials: `src/data/testimonials.js`, clients only. The first quote (Matthew Breakwell,
  WillPower Alliance) is the big full-width card; new client quotes go under it. A card with no
  quote or name stays hidden. Set `SHOW_TESTIMONIALS` to `false` to hide the whole section.
- Privacy notice and terms: `public/privacy.html` and `public/terms.html`, plain pages with their
  own styles. Change the "Last updated" date at the bottom when the words change.
- Link preview image: `public/og.jpg` is a 1200 x 630 screenshot of the hero. Retake it after a
  change to the hero or the name.
- Service pages: words, prices and which projects they show in `src/data/servicePages.js`, styles in
  `src/styles/service.css`, the page in `src/components/service/`. Each page has a 20% charity price
  worked out from `CHARITY_OFF` in `site.js`. To change a painting, edit its svg in `art/services/`,
  then make the pictures again (needs Chrome and `puppeteer-core`):
  `PUPPETEER=path/to/puppeteer-core CHROME=path/to/chrome node scripts/render-scenes.mjs`
- Accent colour: one variable at the top of `src/styles/base.css`
- Domain: the addresses in `index.html`, `public/robots.txt` and `public/sitemap.xml` point at
  `https://viduvish.dev`. If the domain changes, search for it and replace every match.

## Deploying

It's a static site served by a Cloudflare Worker with static assets. Every push to `main` starts a
Workers Build, which runs `npm run build` and then `npx wrangler deploy`. `wrangler.jsonc` tells it
to upload `dist/` and to answer unknown addresses with `404.html` and a real 404 status. Cloudflare
reads `public/_headers` as well, and `robots.txt` and `sitemap.xml` are in `public/`, so they end up
at the site root. Any other static host works if you upload what's inside `dist/`, but only
Cloudflare and Netlify read `_headers`.

The site only answers on `https://viduvish.dev`. `www.viduvish.dev` redirects there with a 301, and
the free `workers.dev` address is switched off, so search engines only ever see one address.

After a deploy, check it:

```bash
npm run smoke -- https://viduvish.dev
```

That checks the home page and the three service pages (that they were prerendered, their titles,
canonical addresses and structured data, that the service pages run no script) and every file they
link to, that the old
CV address is gone, the privacy and terms pages, `robots.txt`,
`sitemap.xml`, the 404
page, the security headers, caching and (on https) the certificate, the http to https redirect and
HSTS. It exits with code 1 if anything fails. If you run it against `npm run preview` the header
checks will fail, because only Cloudflare applies `_headers`.

To roll back, go to the Cloudflare dashboard, Workers & Pages, `vidura-portfolio`, Deployments,
and roll back to the last good version. Nothing gets rebuilt, so it's live in seconds. Then revert
the bad commit on `main`, or the next push deploys it again.

Also turn off Cloudflare Rocket Loader. It rewrites script tags and can clash with the security
policy.

## Test results

Lighthouse was run on 6 December 2026 against the live site, `https://viduvish.dev`, from my own
machine, so these are lab numbers over a real network and will move between runs. The
download sizes are from the production build on the same day. The accessibility and behaviour checks
below were run on 1 November 2026, and the work slider and the new card text on 3 December 2026
(axe, keyboard, swipe, contrast, no sideways scroll from 320 to 1920px). The Services section, the
FAQ and the Toolkit cards were checked with axe on 6 December 2026: 0 violations at desktop and
phone width, with and without reduced motion.

### Lighthouse 12.8.2 (median of 3 runs, first load)

|                          | Mobile (slow 4G, 4x slower CPU) | Desktop               |
| ------------------------ | ------------------------------- | --------------------- |
| Performance              | 73 (runs: 65, 73, 74)           | 92 (runs: 75, 95, 92) |
| Accessibility            | 100                             | 100                   |
| Best practices           | 100                             | 100                   |
| SEO                      | 100                             | 100                   |
| First Contentful Paint   | 2.8 s                           | 0.8 s                 |
| Largest Contentful Paint | 5.6 s                           | 1.3 s                 |
| Total Blocking Time      | 190 ms                          | 0 ms                  |
| Cumulative Layout Shift  | 0.003                           | 0.018                 |
| Speed Index              | 3.9 s                           | 2.0 s                 |

Mobile performance is the one I want to improve. The biggest paint is the hero painting, and
Lighthouse's slow-phone profile punishes everything on the way to it. The page is prerendered into
`index.html`, and everything below the hero (project pictures and their animated lights, the night sky,
the tool scenes, the sunrise) waits for the first scroll, so a first load is now about 0.8 MB on a phone
(0.5 MB of it pictures), down from about 2.3 MB. The first run of each set was slower than the other two,
which is normal for runs over a real network from one machine.

The first load doesn't include Three.js or GSAP. They download after the first scroll or key press,
and Three.js only on screens wider than 700px with motion allowed and real WebGL.

### What gets downloaded

| File                             | Size            | Gzip   | When                                                    |
| -------------------------------- | --------------- | ------ | ------------------------------------------------------- |
| `index.html` (prerendered page)  | 252 kB          | 42 kB  | first load                                              |
| Main script (React and the page) | 273 kB          | 83 kB  | first load                                              |
| Tool scenes and work card lights | 3 to 14 kB each |        | after the first scroll or key press                     |
| GSAP + ScrollTrigger             | 113 kB          | 44 kB  | after the first scroll or key press                     |
| Three.js fireflies               | 529 kB          | 130 kB | near the story section, wide screens with real WebGL    |
| Fonts (seven woff2 files)        | 213 kB total    |        | first load                                              |
| Images (49 webp files)           | 3.2 MB total    |        | hero and About at once, the rest after the first scroll |

The whole `dist/` folder is 4.8 MB. The five extra pictures are the phone copies of the screenshots.

### Accessibility

- axe-core 4.14 (WCAG 2.0, 2.1 and 2.2 A and AA rules plus best practices): 0 violations at 1440,
  834 and 390px, with reduced motion on, and with the phone menu open.
- Keyboard: every link and button can be reached in a sensible order (22 tab stops) and each one
  shows a visible focus ring.
- Reflow and zoom: no horizontal scrolling or clipped text at 320px (400% zoom), including with the
  WCAG text spacing overrides applied.
- Reduced motion: CSS and SVG animations stop, GSAP and Three.js are never downloaded, and every
  section is still visible and complete.
- Contrast: I measured text over the painted scenes pixel by pixel at widths from 320 to 1440px,
  with reduced motion on. Everything clears 4.5:1 at 1440, 1000, 834, 390 and 360px. The misses are
  small: the CMS card tagline at 720px while a lantern floats behind it, the "Say hello" label at
  4.1 to 4.5:1 between 720 and 1000px, and one arrow icon at 320px.
- Headings and landmarks: one `h1`, no skipped levels, a `main`, a labelled `nav` and a `footer`.
  There are no forms on the site.
- Not tested with a screen reader or in real Safari and Firefox yet, only in Chromium.

### Security

- Headers (`public/_headers`): Content-Security-Policy (scripts only from the site itself and the
  Cloudflare beacon), Strict-Transport-Security, X-Content-Type-Options, X-Frame-Options,
  Referrer-Policy, Permissions-Policy and Cross-Origin-Opener-Policy. The free `workers.dev`
  address is switched off and `www` redirects to the main address, so only one copy can be indexed.
- Dependencies: `npm audit --omit=dev` reports 0 vulnerabilities for everything that ships. A plain
  `npm audit` currently lists a moderate `minimatch` advisory inside ESLint. That's dev tooling and
  never reaches the site.
- Secrets and personal data: I scanned the source and the build for keys, tokens, phone numbers and
  personal email addresses and found nothing. The two environment variables are public by design.
- Inputs: there are no forms, logins or server. The email draft behind the call button is encoded,
  booking links have to be `https://`, and links that open a new tab use `rel="noopener"`.

### Behaviour checks

These were checked in Chromium (the test scripts are not part of this repo): navigation by mouse,
touch and keyboard, the mobile menu, the Journey line on tablets and phones (it starts at the first
dot, runs dot to dot and ends in yellow dots), copying the email (including when the browser blocks
it), the project links, the booking links, the custom cursor, the 404 page, the page
with JavaScript switched off, and no console errors or failed requests. I also built it with the
environment variables unset, valid and invalid. After every deploy `npm run smoke` checks the live
files, headers and certificate.

### Analytics

Visit numbers come from Cloudflare Web Analytics. The token is set as the `VITE_CF_ANALYTICS_TOKEN`
build variable, and the build adds Cloudflare's beacon script to the page. It sets no cookies, so
there's no consent banner.

## Licence

© 2026 Vidura Vishwanath. All rights reserved. The fonts (Fraunces, Zen Maru Gothic, DM Mono) are
bundled under the SIL Open Font License, see `src/assets/fonts/`.
