import { useCallback, useEffect, useState } from 'react';

// on tablets and phones the work cards sit in one row you swipe through (Work.jsx). the browser does the
// scrolling and snapping, this keeps track of which card is in front and moves the row when the arrow
// buttons or arrow keys are used
export default function useSlider(trackRef, enabled) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!enabled || !track) return undefined;

    let frame = 0;
    const read = () => {
      frame = 0;
      const slides = [...track.children];
      const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      const end = track.scrollWidth - track.clientWidth;
      let front = 0;
      if (end > 0 && track.scrollLeft >= end - 2) {
        // the last card can't reach the start edge, so the end of the row counts as being on it
        front = slides.length - 1;
      } else {
        let gap = Infinity;
        slides.forEach((slide, i) => {
          const away = Math.abs(slide.offsetLeft - pad - track.scrollLeft);
          if (away < gap) {
            gap = away;
            front = i;
          }
        });
      }
      setIndex(front);
    };
    const soon = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };

    read();
    track.addEventListener('scroll', soon, { passive: true });
    window.addEventListener('resize', soon);
    return () => {
      track.removeEventListener('scroll', soon);
      window.removeEventListener('resize', soon);
      cancelAnimationFrame(frame);
    };
  }, [trackRef, enabled]);

  const goTo = useCallback(
    (to, { focus = false } = {}) => {
      const track = trackRef.current;
      if (!track) return;
      const slides = [...track.children];
      const slide = slides[Math.max(0, Math.min(slides.length - 1, to))];
      if (!slide) return;
      const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      track.scrollTo({ left: slide.offsetLeft - pad, behavior: calm ? 'auto' : 'smooth' });
      // keyboard users: keep focus on the card that is now in front
      if (focus) slide.querySelector('a')?.focus({ preventScroll: true });
    },
    [trackRef],
  );

  const onKeyDown = useCallback(
    (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goTo(index + 1, { focus: true });
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goTo(index - 1, { focus: true });
      }
    },
    [goTo, index],
  );

  return { index, goTo, onKeyDown };
}
