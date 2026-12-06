import { lazy, Suspense } from 'react';
import useAfterFirstInput from '../hooks/useAfterFirstInput';
import useLean from '../hooks/useLean';

// the five scenes are big svgs with pictures inside (svg pictures can't be lazy-loaded), so they are their
// own downloads, fetched after the first scroll. the empty arch keeps its size and navy fill until then
const ART = {
  Frontend: lazy(() => import('./art/tools/FrontendArt')),
  Backend: lazy(() => import('./art/tools/BackendArt')),
  Cloud: lazy(() => import('./art/tools/CloudArt')),
  Motion: lazy(() => import('./art/tools/MotionArt')),
  Cms: lazy(() => import('./art/tools/CmsArt')),
};

export default function ToolCard({ tool, slide }) {
  const lean = useLean();
  const ready = useAfterFirstInput();
  const Art = ART[tool.art];

  // --offset staggers the cards up and down, --delay offsets the bobbing. phones get one column so both stop
  // (the bobbing had the blurred cards re-compositing every frame). on phones the cards are slides in a row
  // (Toolkit.jsx), each one most of the screen wide so the next arch peeks in
  return (
    <div
      className="archWrap mt-(--offset) max-w-[372px] flex-[1_1_330px] animate-[aBob_7s_ease-in-out_var(--delay)_infinite] max-ph:mt-0 max-ph:mb-0 max-ph:w-[min(82%,340px)] max-ph:max-w-none max-ph:flex-none max-ph:animate-none max-ph:snap-start max-ph:snap-always"
      style={{ '--offset': `${tool.offset}px`, '--delay': `${tool.delay}s` }}
      {...lean}
      {...(slide && {
        role: 'group',
        'aria-roledescription': 'slide',
        'aria-label': `${slide.n} of ${slide.total}: ${tool.name}`,
      })}
    >
      {/* glow layers blend with "screen", isolate keeps that inside the arch */}
      <div
        aria-hidden="true"
        className="arch relative isolate aspect-[300/360] w-full overflow-hidden rounded-[150px_150px_26px_26px] border-[3px] border-[rgba(243,233,210,0.85)] bg-[#0b1340] shadow-[0_30px_60px_-26px_rgba(0,0,0,0.9),0_0_50px_-14px_rgba(255,181,71,0.22)] max-ph:shadow-[0_18px_30px_-20px_rgba(0,0,0,0.9),0_0_28px_-10px_rgba(255,181,71,0.22)]"
      >
        {ready && (
          <Suspense fallback={null}>
            <Art />
          </Suspense>
        )}
      </div>

      {/* frosted blur is the most expensive repaint in this section, phones get a solid tint instead */}
      <div className="mt-[18px] rounded-3xl border border-[rgba(255,255,255,0.14)] p-[22px_22px_24px] shadow-[0_24px_48px_-24px_rgba(0,0,0,0.8)] backdrop-blur-[14px] [background:linear-gradient(rgba(10,14,40,0.3),rgba(10,14,40,0.3)),rgba(255,255,255,0.07)] max-ph:shadow-[0_14px_24px_-16px_rgba(0,0,0,0.8)] max-ph:backdrop-blur-none max-ph:[background:rgba(36,44,104,0.8)]">
        <h3 className="font-display text-[26px] font-medium text-cream">{tool.name}</h3>
        <div className="mt-1 text-[15px] text-mist">{tool.tag}</div>
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {tool.chips.map((chip) => (
            <span
              className="rounded-full border border-[rgba(255,255,255,0.18)] bg-[rgba(10,14,40,0.42)] px-[11px] py-[5px] font-mono text-[12px] text-cream"
              key={chip}
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
