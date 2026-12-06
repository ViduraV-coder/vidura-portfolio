import { useEffect, useState } from 'react';
import { afterFirstInput } from '../lib/motion';

// false on the first render (and in the prerendered html), true from the first scroll, touch or key press.
// for pictures far below the hero that css or svg would otherwise fetch straight away, so they don't
// compete with the hero on the first load. the first input comes seconds before anyone reaches them
export default function useAfterFirstInput() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let cancelled = false;
    afterFirstInput().then(() => {
      if (!cancelled) setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);
  return ready;
}
