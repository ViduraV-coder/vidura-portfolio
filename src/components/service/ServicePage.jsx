import { COPY, FOOTER, NAV_CTA, SITE } from '../../data/site';
import { SERVICE_LINKS } from '../../data/servicePages';
import BrowserFrame, { scrollFor } from '../BrowserFrame';
import BookCall from '../ui/BookCall';
import CalendarIcon from '../ui/CalendarIcon';
import CatLogo from '../ui/CatLogo';
import { SceneGround, SceneHero } from './ServiceScene';

// one service page (/charities, /small-business-websites, /online-shops, /web-developer-london). built into plain html at build
// time (scripts/prerender.mjs) and it runs no script: the menu is a <details>, the questions are
// <details>, and everything that moves is css. words in data/servicePages.js, styles in service.css

// links back into the one-page site
const HOME = '/';
const homeLink = (hash) => `/${hash}`;

function Nav({ current }) {
  const links = [
    { href: homeLink('#work'), label: 'Work' },
    { href: homeLink('#services'), label: 'Services' },
    ...SERVICE_LINKS.filter((link) => link.menu !== false),
  ];
  return (
    <nav className="sv-nav" aria-label="Main">
      <a className="sv-brand" href={HOME}>
        <CatLogo />
        {SITE.name}
      </a>
      <div className="sv-links">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            aria-current={link.key === current ? 'page' : undefined}
          >
            {link.label}
          </a>
        ))}
      </div>
      <a className="sv-talk" href={homeLink(NAV_CTA.href)}>
        {NAV_CTA.label}
      </a>
      {/* phones and tablets: the same links in a menu that opens without script */}
      <details className="sv-menu">
        <summary aria-label="Menu">
          <span aria-hidden="true" />
        </summary>
        <div className="sv-menuPanel">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={link.key === current ? 'page' : undefined}
            >
              {link.label}
            </a>
          ))}
          <a className="sv-menuTalk" href={homeLink(NAV_CTA.href)}>
            {NAV_CTA.label}
          </a>
        </div>
      </details>
    </nav>
  );
}

function Price({ p }) {
  return (
    <p className="sv-price">
      {/* a range (or a monthly price) skips the "from" */}
      {!p.range && <span className="sv-from">from</span>}
      {p.price}
      {p.per && <span className="sv-per">{p.per}</span>}
    </p>
  );
}

function Tick() {
  return (
    <span className="sv-tick" aria-hidden="true">
      ✓
    </span>
  );
}

// the page scrolling in the browser window: how far and how fast depends on the picture's shape, and
// phones get a different picture (screenshotPhone), so both are worked out and service.css picks one
function shotScroll(p, imageSize) {
  if (!p.screenshot) return null;
  const wide = scrollFor(imageSize(p.screenshot));
  const phone = p.screenshotPhone ? scrollFor(imageSize(p.screenshotPhone)) : wide;
  return {
    '--shift-d': wide['--shift'],
    '--loop-d': wide['--loop'],
    '--shift-p': phone['--shift'],
    '--loop-p': phone['--loop'],
  };
}

function WorkCard({ p, imageSize }) {
  return (
    <li className="sv-work">
      <img
        className="sv-workArt"
        src={p.backdrop}
        alt=""
        loading="lazy"
        decoding="async"
        style={{ objectPosition: p.backdropPosition }}
      />
      <BrowserFrame
        kind="card"
        domain={p.domain}
        title={p.title}
        wire={p.wire}
        screenshot={p.screenshot}
        screenshotPhone={p.screenshotPhone}
        place="sv-frame"
        shotClassName="sv-shot"
        shotStyle={shotScroll(p, imageSize)}
      />
      <div className="sv-workText">
        <p className="sv-domain">{p.domain} ↗</p>
        <h3>{p.title}</h3>
        <p className="sv-workDesc">{p.desc}</p>
        <ul className="sv-did" aria-label="Delivered">
          {p.delivered.map((item) => (
            <li key={item}>
              <Tick />
              {item}
            </li>
          ))}
        </ul>
        {p.result && (
          <p className="sv-result">
            <span>Result</span>
            {p.result}
          </p>
        )}
      </div>
      {/* the whole card is one link */}
      <a
        className="sv-workLink"
        href={p.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${p.title}`}
      />
    </li>
  );
}

export default function ServicePage({ page: p, imageSize }) {
  return (
    <div className={`sv sv--${p.theme}`}>
      <header className="sv-hero">
        <SceneHero page={p} />
        <div className="sv-wrap">
          <Nav current={p.key} />
          <div className="sv-heroText">
            <p className="sv-label">{p.label}</p>
            <h1>
              {p.heading[0]}
              <em>{p.heading[1]}</em>
            </h1>
            <p className="sv-line">{p.line}</p>
            <p className="sv-intro">{p.intro}</p>
            <p className="sv-badge">{p.badge}</p>
            <div className="sv-btns">
              <BookCall className="sv-btn">
                <CalendarIcon />
                {COPY.contact.book}
              </BookCall>
              <a className="sv-ghost" href={homeLink('#contact')}>
                Tell me about your project
              </a>
            </div>
            <p className="sv-where">{COPY.services.where}</p>
          </div>
        </div>
        <p className="sv-setting" aria-hidden="true">
          {p.setting}
        </p>
      </header>

      <main>
        <section className="sv-sec" aria-labelledby="sv-what">
          <div className="sv-wrap">
            <p className="sv-label">What it does</p>
            <h2 id="sv-what">{p.whatTitle}</h2>
            <ul className="sv-grid3">
              {p.what.map(([title, text]) => (
                <li className="sv-card" key={title}>
                  <h3>
                    <Tick />
                    {title}
                  </h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sv-sec" aria-labelledby="sv-prices">
          <div className="sv-wrap">
            <p className="sv-label">Prices</p>
            <h2 id="sv-prices">{p.pricesTitle}</h2>
            <ul className={p.packages.length > 2 ? 'sv-grid3' : 'sv-grid2'}>
              {p.packages.map((k) => (
                <li className="sv-card sv-pkg" key={k.name}>
                  <h3>{k.name}</h3>
                  <Price p={k} />
                  {k.was && <p className="sv-was">{k.was}</p>}
                  <p>{k.line}</p>
                  <ul>
                    {k.items.map((item) => (
                      <li key={item}>
                        <Tick />
                        {item}
                      </li>
                    ))}
                  </ul>
                  {k.like && <p className="sv-like">{k.like}</p>}
                </li>
              ))}
            </ul>
            <p className="sv-note">{p.priceNote}</p>
            <p className="sv-abroad">
              <b>{COPY.services.abroad.lead}</b> {COPY.services.abroad.text}
            </p>
          </div>
        </section>

        {p.work.length > 0 && (
          <section className="sv-sec" aria-labelledby="sv-work">
            <div className="sv-wrap">
              <p className="sv-label">Selected work</p>
              <h2 id="sv-work">{p.workTitle}</h2>
              <ul className={p.work.length === 1 ? 'sv-grid2 sv-one' : 'sv-grid2'}>
                {p.work.map((w) => (
                  <WorkCard key={w.slug} p={w} imageSize={imageSize} />
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="sv-sec" aria-labelledby="sv-how">
          <div className="sv-wrap">
            <p className="sv-label">How it works</p>
            <h2 id="sv-how">
              From a call to <em>launch</em>
            </h2>
            <ol className="sv-steps">
              {COPY.services.steps.map((step, i) => (
                <li className="sv-card" key={step.title}>
                  <p className="sv-num">0{i + 1}</p>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="sv-sec" aria-labelledby="sv-faq">
          <div className="sv-wrap">
            <p className="sv-label">Questions</p>
            <h2 id="sv-faq">
              Questions people <em>ask</em>
            </h2>
            <div className="sv-faq">
              {p.faq.map((item, i) => (
                <details key={item.q} open={i === 0}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="sv-cta" aria-labelledby="sv-hello">
          <SceneGround page={p} />
          <div className="sv-wrap">
            <div className="sv-panel">
              <p className="sv-label">Say hello</p>
              <h2 id="sv-hello">
                {p.ctaTitle[0]}
                <em>{p.ctaTitle[1]}</em>
              </h2>
              <p>{p.ctaText}</p>
              <div className="sv-btns">
                <BookCall className="sv-btn">
                  <CalendarIcon />
                  {COPY.contact.book}
                </BookCall>
                <a className="sv-ghost" href={p.mail.href}>
                  {p.mail.label}
                </a>
              </div>
              <p className="sv-mail">
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="sv-foot">
        <span>
          © {SITE.year} {SITE.name}
        </span>
        <nav aria-label="Footer">
          {SERVICE_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={link.key === p.key ? 'page' : undefined}
            >
              {link.label}
            </a>
          ))}
          <a href={FOOTER.privacy.href}>{FOOTER.privacy.label}</a>
          <a href={FOOTER.terms.href}>{FOOTER.terms.label}</a>
        </nav>
        <a href={HOME}>Back to the main site</a>
      </footer>
    </div>
  );
}
