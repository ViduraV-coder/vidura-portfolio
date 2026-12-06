import { useEffect } from 'react';

// base.css already stops css animations for reduced motion but svg <animate> ignores that, so pause
// those here (and resume if the setting is switched off)
export default function useReducedMotion() {
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      document.querySelectorAll('svg').forEach((svg) => {
        if (query.matches) svg.pauseAnimations?.();
        else svg.unpauseAnimations?.();
      });
    };
    apply();
    query.addEventListener('change', apply);
    // the toolkit scenes arrive after the first scroll (ToolCard.jsx), so pause those as they appear too
    const added = new MutationObserver((records) => {
      if (!query.matches) return;
      records.forEach((record) =>
        record.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return;
          if (node.tagName === 'svg') node.pauseAnimations?.();
          node.querySelectorAll?.('svg').forEach((svg) => svg.pauseAnimations?.());
        }),
      );
    });
    added.observe(document.body, { childList: true, subtree: true });
    return () => {
      query.removeEventListener('change', apply);
      added.disconnect();
    };
  }, []);
}
