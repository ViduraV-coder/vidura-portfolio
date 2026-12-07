import { CHAPTERS, CHARITY_MAIL, COPY } from '../data/site';
import BookCall from './ui/BookCall';
import CalendarIcon from './ui/CalendarIcon';
import ChapterIntro from './ui/ChapterIntro';
import Scenery from './ui/Scenery';
import { BOOK_BUTTON, GHOST_BUTTON, GLASS_PANEL, STEP_CARD } from './ui/classes';

export default function Charities() {
  const chapter = CHAPTERS.charities;
  const { caption, lead, steps, email } = COPY.charities;

  return (
    <section id="charities" className="chapSec">
      <Scenery section="charities" />

      <div className="relative z-1 mx-auto mb-12 max-w-[920px] text-center max-ph:mb-9">
        <ChapterIntro chapter={chapter} caption={caption} center>
          Good causes get a <em>kinder rate</em>
        </ChapterIntro>
      </div>

      <div className={`${GLASS_PANEL} max-w-[920px]`}>
        <p
          data-reveal
          className="mx-auto max-w-[660px] text-center text-[19px] leading-[1.75] text-balance text-haze max-ph:text-[17px]"
        >
          {lead}
        </p>

        <ol className="m-0 mt-9 grid list-none grid-cols-3 gap-4 p-0 max-tab:grid-cols-1">
          {steps.map((step, i) => (
            <li data-reveal className={STEP_CARD} key={step.title}>
              <div className="font-mono text-[12px] tracking-[0.12em] text-sky">0{i + 1}</div>
              <h3 className="mt-2 font-display text-[22px] leading-[1.2] font-medium text-cream">
                {step.title}
              </h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-[#d6dcf2]">{step.text}</p>
            </li>
          ))}
        </ol>

        <div data-reveal className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <BookCall className={BOOK_BUTTON}>
            <CalendarIcon />
            {COPY.contact.book}
          </BookCall>
          <a className={GHOST_BUTTON} href={CHARITY_MAIL}>
            {email}
          </a>
          <a className={GHOST_BUTTON} href="/charities">
            More on charity websites
          </a>
        </div>
      </div>
    </section>
  );
}
