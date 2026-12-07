import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import App from './App';
import ServicePage from './components/service/ServicePage';
import { PHONE_SIZES, SCENE_SIZES, scenePictures } from './components/service/ServiceScene';
import { SERVICE_PAGES } from './data/servicePages';

// used only at build time (scripts/prerender.mjs): the page is rendered to html once, so the hero and the
// words are in index.html and show before the script has downloaded. main.jsx then takes over that html
export function render() {
  return renderToString(<App />);
}

// the service pages run no script, so they are rendered as plain markup (no react markers). imageSize
// gives the width and height of a built picture, for the screenshot scroll in the work cards
export { SERVICE_PAGES };
export function renderService(key, imageSize) {
  const page = SERVICE_PAGES.find((p) => p.key === key);
  if (!page) throw new Error(`no service page called ${key}`);
  return {
    html: renderToStaticMarkup(<ServicePage page={page} imageSize={imageSize} />),
    pictures: scenePictures(key),
    sizes: { full: SCENE_SIZES, phone: PHONE_SIZES },
  };
}
