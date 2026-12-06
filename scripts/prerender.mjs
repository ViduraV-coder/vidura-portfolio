// runs after `vite build` (npm run build): renders the page to html with the server build of the app and
// puts it inside <div id="root"> in dist/index.html, so the first paint doesn't wait for the script.
// fails the build if anything is off, so a half-made page is never deployed
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const out = resolve('node_modules/.prerender');
const page = resolve('dist/index.html');

try {
  const { render } = await import(pathToFileURL(resolve(out, 'entry-server.js')).href);
  const html = render();
  if (!html.includes('id="top"') && !html.includes('<main')) {
    throw new Error('the rendered page looks empty');
  }

  const index = readFileSync(page, 'utf8');
  const empty = '<div id="root"></div>';
  if (!index.includes(empty)) throw new Error(`${empty} not found in dist/index.html`);
  writeFileSync(page, index.replace(empty, `<div id="root">${html}</div>`));
  console.log(`prerender: ${Math.round(html.length / 1024)} KB of html put into dist/index.html`);
} catch (error) {
  console.error('\nprerender failed:', error);
  process.exit(1);
} finally {
  rmSync(out, { recursive: true, force: true });
}
