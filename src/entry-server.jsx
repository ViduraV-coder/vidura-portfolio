import { renderToString } from 'react-dom/server';
import App from './App';

// used only at build time (scripts/prerender.mjs): the page is rendered to html once, so the hero and the
// words are in index.html and show before the script has downloaded. main.jsx then takes over that html
export function render() {
  return renderToString(<App />);
}
