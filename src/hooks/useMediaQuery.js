import { useSyncExternalStore } from 'react';

// true while the media query matches, and it updates if the window is resized across it. the prerendered
// html (scripts/prerender.mjs) is built as if nothing matches; react corrects it straight after loading
const serverSnapshot = () => false;

export default function useMediaQuery(query) {
  const subscribe = (notify) => {
    const list = window.matchMedia(query);
    list.addEventListener('change', notify);
    return () => list.removeEventListener('change', notify);
  };
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, serverSnapshot);
}
