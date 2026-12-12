import { CHAPTERS, COPY, SERVICE_LINKS } from '../data/site';
import BookCall from './ui/BookCall';
import CalendarIcon from './ui/CalendarIcon';
import ChapterIntro from './ui/ChapterIntro';
import Scenery from './ui/Scenery';
import { BOOK_BUTTON, GHOST_BUTTON, GLASS_PANEL, STEP_CARD } from './ui/classes';

// each package links to the service page that explains it in more detail (data/servicePages.js)
const page = (key) => SERVICE_LINKS.find((l) => l.key === key);
const MORE = {
  'Starter website': { href: page('small-business').href, label: 'More on small business sites' },
  'Business website': { href: page('small-business').href, label: 'More on small business sites' },
  'Online shop': { href: page('online-shops').href, label: 'More on online shops' },
};

// packages with "from" prices, how a project runs, and the questions people ask. words in data/site.js
export default function Services() {
  const chapter = CHAPTERS.services;
  const c = COPY.services;

  return (
    <section id="services" className="chapSec">
      <Scenery section="services" />

      <div className="relative z-1 mx-auto mb-12 max-w-[920px] text-center max-ph:mb-9">
        <ChapterIntro chapter={chapter} caption={c.caption} center>
          Simple packages, <em>fixed prices</em>
        </ChapterIntro>
      </div>

      <div className={`${GLASS_PANEL} max-w-[1120px]`}>
        <p
          data-reveal
          className="mx-auto max-w-[700px] text-center text-[19px] leading-[1.75] text-balance text-haze max-ph:text-[17px]"
        >
          {c.lead}
        </p>

        <ul className="m-0 mt-9 grid list-none grid-cols-3 gap-4 p-0 max-tab:grid-cols-1">
          {c.packages.map((p) => (
            <li
              data-reveal
              className="flex flex-col rounded-[22px] border border-white/14 bg-white/7 p-[24px_24px_26px] max-ph:p-[20px_20px_22px]"
              key={p.name}
            >
              <h3 className="font-display text-[24px] leading-[1.2] font-medium text-cream">
                {p.name}
              </h3>
              <p className="mt-2.5 font-display text-[38px] leading-none font-medium text-amber">
                {/* a package priced as a range (range: true) skips the "from" */}
                {!p.range && (
                  <span className="mr-2 font-mono text-[13px] tracking-[0.08em] text-haze uppercase">
                    from
                  </span>
                )}
                {p.price}
              </p>
              <p className="mt-3 text-[15px] leading-[1.55] text-haze">{p.line}</p>
              <ul className="m-0 mt-4 grid list-none gap-2 p-0 text-[15px] leading-[1.5] text-[#d6dcf2]">
                {p.items.map((item) => (
                  <li className="before:mr-1.5 before:text-honey before:content-['✓']" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
              {p.like && (
                <p className="mt-auto pt-4 font-mono text-[12px] tracking-[0.06em] text-sky uppercase">
                  {p.like}
                </p>
              )}
              {MORE[p.name] && (
                <a
                  className={`${p.like ? 'mt-3' : 'mt-auto pt-4'} -my-2 self-start py-2 text-[15px] font-bold text-honey underline underline-offset-4`}
                  href={MORE[p.name].href}
                >
                  {MORE[p.name].label} →
                </a>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-4 grid grid-cols-2 gap-4 max-tab:grid-cols-1">
          {c.extras.map((x) => (
            <div
              data-reveal
              className="rounded-[22px] border border-white/14 bg-white/7 p-[24px_24px_26px] max-ph:p-[20px_20px_22px]"
              key={x.name}
            >
              <h3 className="font-display text-[22px] leading-[1.2] font-medium text-cream">
                {x.name}
              </h3>
              <p className="mt-2 font-display text-[26px] leading-[1.1] font-medium text-amber">
                {x.price}
              </p>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-[#d6dcf2]">{x.text}</p>
            </div>
          ))}
        </div>

        <h3
          data-reveal
          className="mt-9 text-center font-display text-[26px] leading-[1.2] font-medium text-cream"
        >
          {c.stepsTitle}
        </h3>
        <ol className="m-0 mt-4 grid list-none grid-cols-4 gap-3.5 p-0 max-tab:grid-cols-2 max-ph:grid-cols-1">
          {c.steps.map((step, i) => (
            <li data-reveal className={STEP_CARD} key={step.title}>
              <div className="font-mono text-[12px] tracking-[0.12em] text-sky">0{i + 1}</div>
              <h4 className="mt-1.5 font-display text-[20px] leading-[1.2] font-medium text-cream">
                {step.title}
              </h4>
              <p className="mt-1.5 text-[15px] leading-[1.55] text-[#d6dcf2]">{step.text}</p>
            </li>
          ))}
        </ol>

        <p
          data-reveal
          className="mx-auto mt-7 max-w-[760px] text-center font-mono text-[12px] leading-[1.8] tracking-[0.06em] text-haze uppercase"
        >
          {c.terms}
        </p>
        <p
          data-reveal
          className="mx-auto mt-3.5 max-w-[620px] text-center text-[15px] leading-[1.6] text-[#d6dcf2]"
        >
          <span className="font-medium text-honey">{c.abroad.lead}</span> {c.abroad.text}
        </p>

        <div data-reveal className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <BookCall className={BOOK_BUTTON}>
            <CalendarIcon />
            {COPY.contact.book}
          </BookCall>
          <a className={GHOST_BUTTON} href="#charities">
            {c.charityLink}
          </a>
        </div>
      </div>

      <div className={`${GLASS_PANEL} mt-6 max-w-[920px]`}>
        <h3
          data-reveal
          className="mb-3 font-display text-[30px] leading-[1.2] font-medium text-cream max-ph:text-[26px]"
        >
          {c.faqTitle}
        </h3>
        {c.faq.map((item) => (
          <details data-reveal className="group border-t border-white/14" key={item.q}>
            <summary className="relative flex cursor-pointer list-none items-center justify-between gap-4 py-[18px] font-display text-[20px] font-medium text-cream max-ph:text-[18px] [&::-webkit-details-marker]:hidden">
              {item.q}
              <span
                className="shrink-0 text-[26px] leading-none text-amber transition-transform group-open:rotate-45"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <p className="m-0 mb-5 max-w-[720px] text-[16px] leading-[1.65] text-[#d6dcf2]">
              {item.a}
              {item.link && (
                <>
                  {' '}
                  <a className="text-amber underline underline-offset-4" href={item.link.href}>
                    {item.link.label}
                  </a>
                </>
              )}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
