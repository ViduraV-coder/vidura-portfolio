/* global document -- the page.evaluate callbacks run in the browser */
// turns the painted service-page scenes in art/services/*.svg into the webp pictures the pages use
// (src/assets/img/services/). the svgs are the source: edit one, then run this again.
//
//   PUPPETEER=path/to/puppeteer-core CHROME=path/to/chrome node scripts/render-scenes.mjs
//
// puppeteer is not a dependency of the site, point PUPPETEER at any copy of puppeteer-core. the svgs use
// heavy filters (brush strokes, paper texture), far too slow to draw live on a phone, so they are drawn
// once here. the bits that move (lanterns, fireflies, ripples, steam, rain) are left out of the svgs and
// drawn by the page on top (src/data/servicePages.js)
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const puppeteer = require(process.env.PUPPETEER || 'puppeteer-core');
const chrome = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const src = resolve('art/services');
const out = resolve('src/assets/img/services');
const fonts = resolve('src/assets/fonts');
mkdirSync(out, { recursive: true });

// widths to make. scenes are 1440 x 900 and cover the hero, so a 1440px screen shows them ~1730px wide
// and a 4k screen (zoomed 2.66, see service.css) ~3840. phones get the middle half only (x 360-1080),
// which is all they ever show. grounds are the 1440 x 300 strips under the closing panel
const SIZES = {
  scene: { widths: [1280, 1920, 2560, 3840], clip: { x: 0, width: 1440 } },
  phone: { widths: [720, 1080, 1440], clip: { x: 360, width: 720 } },
  ground: { widths: [1440, 2880, 3840], clip: { x: 0, width: 1440 } },
};
const QUALITY = 80;

const fontFace = (family, file, style = 'normal') =>
  `@font-face{font-family:'${family}';font-style:${style};font-weight:100 900;src:url('${pathToFileURL(resolve(fonts, file)).href}')}`;
const css =
  fontFace('Fraunces', 'fraunces-opsz-normal.woff2') +
  fontFace('Fraunces', 'fraunces-opsz-italic.woff2', 'italic') +
  fontFace('DM Mono', 'dm-mono-400.woff2') +
  'html,body{margin:0;background:#000}svg{display:block}';

const browser = await puppeteer.launch({ executablePath: chrome, headless: 'new' });
const made = [];
try {
  for (const file of readdirSync(src).filter((f) => f.endsWith('.svg'))) {
    const name = file.replace('.svg', '');
    const ground = name.endsWith('-ground');
    const svg = readFileSync(resolve(src, file), 'utf8');
    const height = Number(/viewBox="0 0 1440 (\d+)"/.exec(svg)[1]);
    const html = `<!doctype html><html><head><base href="${pathToFileURL(src).href}/"><style>${css}</style></head><body>${svg.replace('<svg ', '<svg width="1440" height="' + height + '" ')}</body></html>`;
    // the page is opened as a file, not with setContent: a page made with setContent may not load local
    // files, so the fonts and the pictures inside the svg (the lanterns in charities-ground) would break
    // and chrome's broken-picture icon would end up in the webp
    const pageFile = resolve(tmpdir(), `render-scene-${name}.html`);
    writeFileSync(pageFile, html);

    for (const kind of ground ? ['ground'] : ['scene', 'phone']) {
      const { widths, clip } = SIZES[kind];
      for (const width of widths) {
        const scale = width / clip.width;
        const page = await browser.newPage();
        await page.setViewport({ width: 1440, height, deviceScaleFactor: scale });
        await page.goto(pathToFileURL(pageFile).href, { waitUntil: 'load' });
        await page.evaluate(() => document.fonts.ready);
        // stop if a font or a picture inside the svg did not load, rather than save a broken picture
        const broken = await page.evaluate(async () => {
          const bad = [...document.fonts].filter((f) => f.status === 'error').map((f) => f.family);
          for (const el of document.querySelectorAll('image')) {
            const url = new URL(el.getAttribute('href'), document.baseURI).href;
            const ok = await new Promise((done) => {
              const img = new globalThis.Image();
              img.onload = () => done(true);
              img.onerror = () => done(false);
              img.src = url;
            });
            if (!ok) bad.push(url);
          }
          return bad;
        });
        if (broken.length) throw new Error(`${file}: could not load ${broken.join(', ')}`);
        // smil stars would be caught mid-twinkle, show them all at full strength
        await page.evaluate(() => document.querySelector('svg').pauseAnimations?.());
        const buffer = await page.screenshot({
          type: 'webp',
          quality: QUALITY,
          clip: { x: clip.x, y: 0, width: clip.width, height },
        });
        await page.close();
        const base = ground ? name : kind === 'phone' ? `${name}-phone` : name;
        const outFile = `${base}-${width}.webp`;
        writeFileSync(resolve(out, outFile), buffer);
        made.push(`${outFile} ${Math.round(buffer.length / 1024)} KB`);
      }
    }
    rmSync(pageFile, { force: true });
  }
} finally {
  await browser.close();
}
console.log(made.join('\n'));
