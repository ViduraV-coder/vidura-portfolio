import { CHAPTERS, COPY } from '../data/site';
import { TOOLS } from '../data/toolkit';
import ChapterIntro from './ui/ChapterIntro';
import Scenery from './ui/Scenery';
import { GLASS_PANEL } from './ui/classes';

// one compact panel, five groups. it used to be five painted arches, which made the page much longer
// for something a client only glances at
export default function Toolkit() {
  const chapter = CHAPTERS.toolkit;
  return (
    <section id="toolkit" className="chapSec">
      <Scenery section="toolkit" />

      <div className="relative z-1 mx-auto mb-12 max-w-[760px] text-center max-ph:mb-9">
        <ChapterIntro chapter={chapter} caption={COPY.toolkit.caption} center>
          Tools I <em>reach for</em>
        </ChapterIntro>
      </div>

      <div className={`${GLASS_PANEL} max-w-[1180px] max-ph:backdrop-blur-none`}>
        <ul className="m-0 grid list-none grid-cols-5 gap-7 p-0 max-lap:grid-cols-3 max-ph:grid-cols-1 max-ph:gap-[22px]">
          {TOOLS.map((tool) => (
            <li data-reveal key={tool.name}>
              <h3 className="font-display text-[22px] font-medium text-cream">{tool.name}</h3>
              <p className="mt-1 text-[15px] text-haze">{tool.tag}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {tool.chips.map((chip) => (
                  <span
                    className="rounded-full border border-[rgba(255,255,255,0.18)] bg-[rgba(10,14,40,0.42)] px-[11px] py-[5px] font-mono text-[12px] text-cream"
                    key={chip}
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
