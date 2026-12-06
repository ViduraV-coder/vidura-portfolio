import { lazy, Suspense } from 'react';
import useAfterFirstInput from '../hooks/useAfterFirstInput';
import useLean from '../hooks/useLean';
import useScrollPreview from '../hooks/useScrollPreview';
import BrowserFrame from './BrowserFrame';

// the animated lights that sit on top of each backdrop, keyed by project slug. hundreds of svg animations
// in all, so they are their own downloads and only added after the first scroll (the cards are far below
// the hero); until then the painted backdrop is all there is, and nobody is looking yet
const FX = {
  'st-anthonys': lazy(() => import('./art/work/AnthonyFx')),
  purehydro: lazy(() => import('./art/work/PurehydroFx')),
  fletching: lazy(() => import('./art/work/FletchingFx')),
  imedra: lazy(() => import('./art/work/ImedraFx')),
  natyadarshitha: lazy(() => import('./art/work/NatyaFx')),
  willpower: lazy(() => import('./art/work/WillpowerFx')),
};

// tailwind needs whole class strings, so the sizes the data file can ask for are spelled out
const SPAN = { 5: 'col-span-5', 7: 'col-span-7', 12: 'col-span-12' };
const HEIGHT = { 540: 'h-[540px]', 680: 'h-[680px]' };

// at 1000px and narrower the cards are slides in one row (Work.jsx). each takes most of the row so the next
// one peeks in from the right, and snaps into place when you let go
const SLIDE =
  'max-tab:w-[min(78%,620px)] max-tab:flex-none max-tab:snap-start max-tab:snap-always max-ph:w-[max(260px,calc(100%-24px))]';

// three layouts: "card" is the tall one (picture on top, words at the bottom), "wide" is a banner with the
// browser on the right, "flip" has it on the left. when the grid is too narrow for two cards (container
// query, ~968px) everything stacks: browser, then words. wide banners also stack below max-lap (1180px)
const LAYOUT = {
  card: {
    box: '@max-[968px]/work:col-[1/-1] @max-[968px]/work:flex @max-[968px]/work:h-auto @max-[968px]/work:flex-col',
    text: 'right-0 bottom-0 left-0 px-8 pt-[90px] pb-[30px] bg-[linear-gradient(180deg,rgba(5,8,24,0)_0%,rgba(5,8,24,0.92)_46%)]',
    title: 'mt-1.5 text-[36px]',
    desc: 'mt-1.5 leading-[1.5] text-[rgba(243,233,210,0.9)]',
    delivered: 'mt-3',
    tags: 'mt-3.5',
  },
  wide: {
    box: 'max-lap:flex max-lap:h-auto max-lap:flex-col @max-[968px]/work:col-[1/-1] @max-[968px]/work:flex @max-[968px]/work:h-auto @max-[968px]/work:flex-col',
    text: 'top-0 bottom-0 left-0 flex w-[56%] flex-col justify-center py-0 pr-10 pl-11 bg-[linear-gradient(90deg,rgba(5,8,24,0.92)_0%,rgba(5,8,24,0.7)_62%,rgba(5,8,24,0)_100%)]',
    title: 'mt-2 text-[40px] leading-[1.05]',
    // dark halo so the words stay readable over a bright sunset
    desc: 'mt-2.5 max-w-[min(460px,calc(89%-90px))] max-lap:max-w-[460px] leading-[1.55] text-[rgba(243,233,210,0.92)] [text-shadow:0_1px_12px_rgba(5,8,24,0.85)]',
    // both lines stop before the browser frame, which starts mid-banner (text box is 56% + padding,
    // the sum below is what is left)
    delivered: 'mt-3.5 max-w-[min(460px,calc(89%-90px))] max-lap:max-w-none',
    tags: 'mt-4',
  },
  flip: {
    box: 'max-lap:flex max-lap:h-auto max-lap:flex-col @max-[968px]/work:col-[1/-1] @max-[968px]/work:flex @max-[968px]/work:h-auto @max-[968px]/work:flex-col',
    text: 'top-0 right-0 bottom-0 flex w-[40%] flex-col justify-center py-0 pr-11 pl-[calc(7%+36px)] bg-[linear-gradient(270deg,rgba(5,8,24,0.92)_0%,rgba(5,8,24,0.76)_78%,rgba(5,8,24,0)_100%)]',
    title: 'mt-2 text-[40px] leading-[1.05]',
    desc: 'mt-2.5 max-w-[460px] leading-[1.55] text-[rgba(243,233,210,0.92)] [text-shadow:0_1px_12px_rgba(5,8,24,0.85)]',
    delivered: 'mt-3.5 max-w-[460px] max-lap:max-w-none',
    tags: 'mt-4',
  },
};

// the text block once its card has stacked
const STACKED_TEXT = {
  card: '@max-[968px]/work:relative @max-[968px]/work:order-2 @max-[968px]/work:w-auto @max-[968px]/work:bg-[linear-gradient(180deg,rgba(5,8,24,0)_0%,rgba(5,8,24,0.86)_12%,rgba(5,8,24,0.92)_100%)] @max-[968px]/work:p-[34px_40px_36px]',
  wide: 'max-lap:relative max-lap:order-2 max-lap:w-auto max-lap:bg-[linear-gradient(180deg,rgba(5,8,24,0)_0%,rgba(5,8,24,0.86)_12%,rgba(5,8,24,0.92)_100%)] max-lap:p-[34px_40px_36px] @max-[968px]/work:relative @max-[968px]/work:order-2 @max-[968px]/work:w-auto @max-[968px]/work:bg-[linear-gradient(180deg,rgba(5,8,24,0)_0%,rgba(5,8,24,0.86)_12%,rgba(5,8,24,0.92)_100%)] @max-[968px]/work:p-[34px_40px_36px]',
};
STACKED_TEXT.flip = STACKED_TEXT.wide;

export default function WorkCard({ project: p, slide }) {
  // the cards are well below the hero: their pictures are only asked for after the first scroll
  const soon = useAfterFirstInput();
  const lean = useLean();
  const preview = useScrollPreview();
  const Fx = FX[p.slug];
  const kind = p.flip ? 'flip' : p.wide ? 'wide' : 'card';
  const layout = LAYOUT[kind];

  return (
    <article
      data-reveal
      className={`wcard group/card relative isolate overflow-hidden rounded-[32px] shadow-[0_30px_60px_-28px_rgba(0,0,0,0.9)] ${SPAN[p.span]} ${HEIGHT[p.height]} ${SLIDE} ${layout.box}`}
      // only while the cards are a slider, the grid on a laptop is not a carousel
      {...(slide && {
        'aria-roledescription': 'slide',
        'aria-label': `${slide.n} of ${slide.total}: ${p.title}`,
      })}
      {...lean}
      {...preview}
    >
      {/* an img rather than a css background so the browser can hold it back until the card is near the screen */}
      <img
        className="cardArt absolute inset-0 size-full animate-[kenb_22s_ease-in-out_infinite_alternate] object-cover"
        src={soon ? p.backdrop : undefined}
        alt=""
        loading="lazy"
        decoding="async"
        data-soon=""
        style={{ objectPosition: p.backdropPosition }}
      />
      {soon && Fx && (
        <Suspense fallback={null}>
          <Fx />
        </Suspense>
      )}
      <BrowserFrame
        kind={kind}
        domain={p.domain}
        title={p.title}
        wire={p.wire}
        screenshot={p.screenshot}
        screenshotPhone={p.screenshotPhone}
        soon={soon}
      />
      <span
        className="absolute top-5 right-5 z-5 flex size-10 items-center justify-center rounded-full border border-[rgba(255,255,255,0.28)] bg-[rgba(10,14,40,0.62)] text-[18px] text-cream backdrop-blur-[10px]"
        aria-hidden="true"
      >
        ↗
      </span>

      {/* grow and start: slides in a row are as tall as the tallest, so the shaded text block runs to the bottom */}
      <div
        className={`absolute max-tab:flex max-tab:grow max-tab:flex-col max-tab:justify-start max-ph:p-[26px_24px_28px]! ${layout.text} ${STACKED_TEXT[kind]}`}
      >
        {/* tighter tracking on phones so the long domain and its arrow fit on one line */}
        <div className="font-mono text-[13px] tracking-[0.14em] text-honey [text-shadow:0_1px_8px_rgba(5,8,24,0.85)] max-ph:text-[12px] max-ph:tracking-[0.06em] max-xxs:text-[11px] max-xxs:tracking-[0.03em]">
          {p.n} &nbsp;·&nbsp; {p.domain} ↗
        </div>
        <h3
          className={`font-display font-medium wrap-break-word text-cream max-ph:text-[30px]! @max-[968px]/work:text-[34px] ${layout.title}`}
        >
          {p.title}
        </h3>
        <div className={`text-[16px] ${layout.desc}`}>{p.desc}</div>
        {p.delivered?.length > 0 && (
          <ul
            className={`m-0 flex list-none flex-wrap gap-x-3.5 gap-y-0.5 p-0 text-[15px] leading-[1.55] text-[rgba(243,233,210,0.95)] [text-shadow:0_1px_8px_rgba(5,8,24,0.9)] ${layout.delivered}`}
          >
            <li className="font-mono text-[12px] leading-[1.9] tracking-[0.14em] text-honey uppercase">
              Delivered
            </li>
            {p.delivered.map((item) => (
              <li className="before:mr-1.5 before:text-honey before:content-['✓']" key={item}>
                {item}
              </li>
            ))}
          </ul>
        )}
        {/* a site that is still being built, set in data/work.js */}
        {p.wip && (
          <div
            className={`flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[12px] leading-[1.55] ${layout.delivered}`}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-[rgba(255,194,94,0.75)] bg-[rgba(255,194,94,0.12)] px-3 py-[3px] text-honey">
              <span className="relative size-2" aria-hidden="true">
                <span className="absolute inset-0 animate-[dotPing_1.9s_cubic-bezier(0,0,0.2,1)_infinite] rounded-full bg-amber" />
                <span className="relative block size-2 rounded-full bg-amber" />
              </span>
              Work in progress
            </span>
            <span className="text-[rgba(243,233,210,0.85)] [text-shadow:0_1px_8px_rgba(5,8,24,0.85)]">
              {p.wip}
            </span>
          </div>
        )}
        {/* what the site did for the client, set in data/work.js */}
        {p.result && (
          <div
            className={`flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[14px] leading-[1.55] ${layout.delivered}`}
          >
            <span className="rounded-full bg-amber px-3 py-[3px] font-mono text-[12px] font-bold tracking-[0.08em] text-ink uppercase">
              Result
            </span>
            <span className="text-cream [text-shadow:0_1px_8px_rgba(5,8,24,0.9)]">{p.result}</span>
          </div>
        )}
        {/* in the slider the tags sit at the bottom, so cards of different lengths still line up */}
        <div className={`flex flex-wrap gap-2 max-tab:mt-auto max-tab:pt-4 ${layout.tags}`}>
          {p.tags.map((tag) => (
            <span
              className="rounded-full border border-[rgba(243,233,210,0.5)] px-3 py-[5px] font-mono text-[12px] text-cream"
              key={tag}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* the whole card is one link */}
      <a
        className="absolute inset-0 z-6 focus-visible:rounded-[32px] focus-visible:[outline-offset:-6px]"
        href={p.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${p.title}`}
      />
    </article>
  );
}
