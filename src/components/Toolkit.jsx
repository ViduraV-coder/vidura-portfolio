import { useRef } from 'react';
import { CHAPTERS, COPY } from '../data/site';
import { TOOLS } from '../data/toolkit';
import useMediaQuery from '../hooks/useMediaQuery';
import useSlider from '../hooks/useSlider';
import ChapterIntro from './ui/ChapterIntro';
import Scenery from './ui/Scenery';
import SliderControls from './ui/SliderControls';
import ToolCard from './ToolCard';

export default function Toolkit() {
  const chapter = CHAPTERS.toolkit;
  // phones: the five arches stand in one row you swipe through, like lanterns along a path, instead of
  // five tall cards stacked down the page
  const slider = useMediaQuery('(max-width: 700px)');
  const track = useRef(null);
  const { index, goTo, onKeyDown } = useSlider(track, slider);
  const total = TOOLS.length;

  return (
    <section id="toolkit" className="chapSec">
      <Scenery section="toolkit" />

      <div className="relative z-1 mx-auto mb-20 max-w-[760px] text-center max-tab:mb-[60px] max-ph:mb-11">
        <ChapterIntro chapter={chapter} caption={COPY.toolkit.caption} center>
          Tools I <em>reach for</em>
        </ChapterIntro>
      </div>

      <div
        className="relative z-1"
        {...(slider && {
          role: 'group',
          'aria-roledescription': 'carousel',
          'aria-label': 'Toolkit',
        })}
      >
        {/* on phones the row runs out to the screen edges (--gx is the page's side padding) so the next
            arch peeks in */}
        <div
          id="toolRow"
          ref={track}
          className="flex flex-wrap items-start justify-center gap-x-9 gap-y-11 max-ph:-mx-(--gx) max-ph:snap-x max-ph:snap-mandatory max-ph:scroll-px-(--gx) max-ph:[scrollbar-width:none] max-ph:flex-nowrap max-ph:justify-start max-ph:gap-3.5 max-ph:overflow-x-auto max-ph:overscroll-x-contain max-ph:px-(--gx) max-ph:pt-1 max-ph:pb-8 max-ph:[&::-webkit-scrollbar]:hidden"
          onKeyDown={slider ? onKeyDown : undefined}
          tabIndex={slider ? 0 : undefined}
        >
          {TOOLS.map((tool, i) => (
            <ToolCard
              key={tool.name}
              tool={tool}
              slide={slider ? { n: i + 1, total } : undefined}
            />
          ))}
        </div>
        {slider && (
          <SliderControls
            index={index}
            total={total}
            title={TOOLS[index].name}
            controls="toolRow"
            noun="tool area"
            onPrev={() => goTo(index - 1)}
            onNext={() => goTo(index + 1)}
          />
        )}
      </div>
    </section>
  );
}
