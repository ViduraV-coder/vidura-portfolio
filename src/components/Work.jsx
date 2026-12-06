import { useRef } from 'react';
import { CHAPTERS, COPY } from '../data/site';
import { PROJECTS } from '../data/work';
import useMediaQuery from '../hooks/useMediaQuery';
import useSlider from '../hooks/useSlider';
import BokehBand from './art/BokehBand';
import ChapterIntro from './ui/ChapterIntro';
import Scenery from './ui/Scenery';
import SliderControls from './ui/SliderControls';
import ResultsStrip from './ResultsStrip';
import Testimonials from './Testimonials';
import WorkCard from './WorkCard';

export default function Work() {
  const chapter = CHAPTERS.work;
  // 1000px and narrower: one row of cards you swipe through, so a longer project list doesn't make the page longer
  const slider = useMediaQuery('(max-width: 1000px)');
  const track = useRef(null);
  const { index, goTo, onKeyDown } = useSlider(track, slider);
  const total = PROJECTS.length;

  return (
    <section id="work" className="chapSec">
      <Scenery section="work">
        <BokehBand />
      </Scenery>

      {/* between 701 and 1000px the moon sits right of the heading, so keep the words clear of it */}
      <div className="relative z-1 mb-[52px] max-w-[620px] max-tab:min-ph:max-w-[max(340px,calc(100vw-441px))]">
        <ChapterIntro chapter={chapter} caption={COPY.work.caption}>
          Things I've <em>built</em>
        </ChapterIntro>
        <p
          data-reveal
          className="mt-4 text-[17px] leading-[1.6] text-haze [text-shadow:0_1px_8px_rgba(5,8,24,0.9)]"
        >
          {COPY.work.lead}
        </p>
      </div>

      {/* also the container the cards size against (@container/work). in slider mode the row runs out to the
          edges of the screen (--gx is the page's side padding, story.css) so the next card peeks in */}
      <div
        className="@container/work relative z-1"
        {...(slider && {
          role: 'group',
          'aria-roledescription': 'carousel',
          'aria-label': 'Selected work',
        })}
      >
        <div
          id="workRow"
          ref={track}
          className="grid grid-cols-[repeat(12,minmax(0,1fr))] gap-7 max-tab:relative max-tab:-mx-(--gx) max-tab:flex max-tab:snap-x max-tab:snap-mandatory max-tab:scroll-px-(--gx) max-tab:[scrollbar-width:none] max-tab:gap-5 max-tab:overflow-x-auto max-tab:overscroll-x-contain max-tab:px-(--gx) max-tab:pt-1 max-tab:pb-10 max-ph:gap-3.5 max-tab:[&::-webkit-scrollbar]:hidden"
          onKeyDown={slider ? onKeyDown : undefined}
        >
          {PROJECTS.map((project, i) => (
            <WorkCard
              key={project.n}
              project={project}
              slide={slider ? { n: i + 1, total } : undefined}
            />
          ))}
        </div>
        {slider && (
          <SliderControls
            index={index}
            total={total}
            title={PROJECTS[index].title}
            controls="workRow"
            onPrev={() => goTo(index - 1)}
            onNext={() => goTo(index + 1)}
          />
        )}
      </div>

      <ResultsStrip />
      <Testimonials />
    </section>
  );
}
