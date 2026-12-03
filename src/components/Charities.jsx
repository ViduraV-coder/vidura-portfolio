import { CHAPTERS, CHARITY_MAIL, COPY } from '../data/site';
import BookCall from './ui/BookCall';
import ChapterIntro from './ui/ChapterIntro';
import Scenery from './ui/Scenery';
import { GHOST_BUTTON } from './ui/classes';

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

      {/* navy tint under the glass so the words stay readable over the stars */}
      <div className="relative z-1 mx-auto max-w-[920px] rounded-[32px] border border-[rgba(255,255,255,0.16)] p-[44px_48px] shadow-[0_24px_48px_-26px_rgba(0,0,0,0.8)] backdrop-blur-[14px] [background:linear-gradient(rgba(10,14,40,0.46),rgba(10,14,40,0.46)),rgba(255,255,255,0.08)] max-tab:p-[36px_30px] max-ph:rounded-3xl max-ph:p-[28px_20px]">
        <p
          data-reveal
          className="mx-auto max-w-[660px] text-center text-[19px] leading-[1.75] text-balance text-haze max-ph:text-[17px]"
        >
          {lead}
        </p>

        <ol className="m-0 mt-9 grid list-none grid-cols-3 gap-4 p-0 max-tab:grid-cols-1">
          {steps.map((step, i) => (
            <li
              data-reveal
              className="rounded-[20px] border border-white/14 bg-white/7 px-[22px] py-5"
              key={step.title}
            >
              <div className="font-mono text-[12px] tracking-[0.12em] text-sky">0{i + 1}</div>
              <h3 className="mt-2 font-display text-[22px] leading-[1.2] font-medium text-cream">
                {step.title}
              </h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-[#d6dcf2]">{step.text}</p>
            </li>
          ))}
        </ol>

        <div data-reveal className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <BookCall className="inline-flex items-center gap-3 rounded-full bg-accent px-8 py-[18px] text-[18px] font-bold text-ink shadow-[0_16px_36px_-14px_rgba(255,181,71,0.6)] max-ph:px-6 max-ph:py-4 max-ph:text-[17px]">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <rect
                x="2.5"
                y="4"
                width="15"
                height="13.5"
                rx="3"
                stroke="#120F26"
                strokeWidth="2"
              />
              <path
                d="M2.5 8.5H17.5M6.5 2.5V5.5M13.5 2.5V5.5"
                stroke="#120F26"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            {COPY.contact.book}
          </BookCall>
          <a className={GHOST_BUTTON} href={CHARITY_MAIL}>
            {email}
          </a>
        </div>
      </div>
    </section>
  );
}
