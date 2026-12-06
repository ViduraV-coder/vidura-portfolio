import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './styles/fonts.css';
import './styles/index.css';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// the build puts a prerendered copy of the page in index.html (scripts/prerender.mjs), react picks that up.
// the dev server has an empty root, so it renders from scratch there
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
