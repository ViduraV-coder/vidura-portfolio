// all the text and links for the page, the components only lay them out

// the booking link has to be a normal https url. anything else (typo, no https://, junk) is ignored and
// the default is used, so the button always works
function httpsLink(value) {
  if (!value) return '';
  try {
    const url = new URL(value);
    if (url.protocol === 'https:') return url.href;
  } catch {
    // not a url, falls through
  }
  if (import.meta.env.DEV)
    console.warn(`VITE_BOOKING_URL ignored, it needs to start with https:// (got "${value}")`);
  return '';
}

const BOOKING_PAGE = 'https://calendly.com/viduvish97/15-min-meeting';

// the london page (servicePages.js), linked from the footers and the home page's questions
export const LONDON_PAGE = '/web-developer-london';

export const SITE = {
  name: 'Vidura Vishwanath',
  email: 'hello@viduvish.dev',
  year: 2026,
  github: 'https://github.com/ViduraV-coder',
  linkedin: 'https://linkedin.com/in/vidura-vishwanath',
  // my calendly page. for another calendar (cal.com, a google appointment page...) set
  // VITE_BOOKING_URL=https://... in .env or the host's settings and that wins. set BOOKING_PAGE to ''
  // and the button opens a pre-written email instead
  booking: httpsLink(import.meta.env.VITE_BOOKING_URL) || BOOKING_PAGE,
};

const CALL_SUBJECT = '15-minute intro call';
const CALL_BODY = `Hi Vidura,

I'd like to book a 15-minute call about my project.

What I need:
Rough timeline:
Good times for me (UK time):
`;

const CHARITY_SUBJECT = 'Website for our charity or community group';
const CHARITY_BODY = `Hi Vidura,

We're a charity or community group and we'd like to talk about a website.

About us:
What the site needs to do:
Rough timeline:
`;

// the charity discount in percent, used for the prices on /charities (data/servicePages.js). the words
// in COPY.charities, COPY.services and the form say it too, change them with it
export const CHARITY_OFF = 20;

// the "email about your group" button in the charities section, pre-filled so the first email already says who it is
export const CHARITY_MAIL = `mailto:${SITE.email}?subject=${encodeURIComponent(CHARITY_SUBJECT)}&body=${encodeURIComponent(CHARITY_BODY)}`;

// where every "Book a 15-minute call" button points
export const BOOK_CALL = SITE.booking
  ? { href: SITE.booking, external: true }
  : {
      href: `mailto:${SITE.email}?subject=${encodeURIComponent(CALL_SUBJECT)}&body=${encodeURIComponent(CALL_BODY)}`,
      external: false,
    };

export const NAV = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#journey', label: 'Journey' },
  { href: '#charities', label: 'Charities' },
];

export const NAV_CTA = { href: '#contact', label: "Let's talk" };

export const HERO = {
  badge: 'TAKING ON NEW PROJECTS',
  lead: "Websites for small businesses and charities that bring in enquiries, sales and supporters. I'm a freelance full-stack developer in London, working with clients anywhere, and I build every site myself.",
  primary: { href: '#work', label: 'See my work' },
  secondary: { label: 'Book a free 15-minute call' },
  cue: 'SCROLL',
};

export const ABOUT = {
  eyebrow: '01 - ABOUT',
  lead: "I'm a freelance full-stack developer building websites and web apps. I work with small businesses and charities and I do every project myself, from the first call to launch, so you always talk to the person building your site. I like sweating the small details.",
  stats: [
    { value: '5+ yrs', label: 'building for the web' },
    { value: 'London', label: "where I'm based" },
    { value: '2', label: 'countries with clients, the UK and Sri Lanka' },
  ],
};

// the small label above each heading
export const CHAPTERS = {
  work: { eyebrow: '02 - SELECTED WORK' },
  services: { eyebrow: '03 - SERVICES' },
  toolkit: { eyebrow: '04 - TOOLKIT' },
  journey: { eyebrow: '05 - JOURNEY' },
  charities: { eyebrow: '06 - GOOD CAUSES' },
  contact: { eyebrow: '07 - SAY HELLO' },
};

export const COPY = {
  work: {
    caption:
      'The valley switches its lights on, one window at a time. Each one is something I built.',
    lead: 'Sites for clients in the UK and Sri Lanka, from charities to shops and freight.',
  },
  // prices are "from" figures; every project still gets a fixed quote after the call
  services: {
    caption: 'The workshop door, with the prices chalked on it.',
    lead: 'Websites for small businesses and charities. Every project gets a fixed quote after a free 15-minute call, so you know the full price before anything starts.',
    packages: [
      {
        name: 'Starter website',
        price: '£500 - £1,400',
        range: true,
        line: '£500 for a one-page site, with a contact form to your inbox, working on phones, launched on your domain. Up to £1,400 for five pages.',
        items: [
          'One page, or up to 5 pages',
          'Contact form to your inbox',
          'Works on phones, tablets and desktops',
          'Basic SEO',
          'Launched on your domain',
        ],
      },
      {
        name: 'Business website',
        price: '£1,800',
        line: 'For service businesses that run on enquiries.',
        items: [
          'A page for each service',
          'Enquiry and booking forms',
          'Leads sent to your CRM or inbox',
          'WhatsApp and online booking',
        ],
        like: "Like St. Anthony's Service",
      },
      {
        name: 'Online shop',
        price: '£2,200',
        line: 'Sell your products online.',
        items: [
          'WooCommerce or Shopify',
          'Products, categories and cart',
          'Card payments',
          'Add products yourself after launch',
        ],
        like: 'Like Purehydro and Imedra Healthcare',
      },
    ],
    extras: [
      {
        name: 'Bigger builds',
        price: 'Quoted per project, usually from £5,000',
        text: 'Custom web apps, and sites that connect to the systems you already use. Like Fletching Logistics.',
      },
      {
        name: 'Care plan',
        price: '£60 a month',
        text: 'Updates, backups, security checks and up to 1 hour of changes every month.',
      },
    ],
    stepsTitle: 'How it works',
    steps: [
      { title: 'Free call', text: '15 minutes about your business and what the site needs to do.' },
      { title: 'Fixed quote', text: "The price, what's included and a launch date. 50% to start." },
      {
        title: 'Build',
        text: 'Two rounds of changes are included. The timeline starts when your content arrives.',
      },
      {
        title: 'Launch and care',
        text: 'Live on your domain, the last 50% due, then the care plan if you want it.',
      },
    ],
    terms:
      "50% to start · 50% at launch · No VAT to add, I'm not VAT registered · The site is yours once it's paid for · Hosting and your domain stay in your name",
    // prices are for the UK; outside it the price depends on the country, so it is quoted after the call
    abroad: {
      lead: 'Outside the UK?',
      text: "Prices depend on your country. Book a free call and I'll give you a fixed quote in your currency.",
    },
    where: 'Based in London · Clients anywhere',
    charityLink: 'Charities get 20% off',
    faqTitle: 'Questions people ask',
    faq: [
      {
        q: 'How long does a site take?',
        a: 'Most small sites take 2 to 4 weeks from the day your content arrives. A shop, or a site with bookings and a CRM, takes a little longer. You get a launch date in the quote.',
      },
      {
        q: 'What do you need from me?',
        a: "Your words, photos and logo, and access to anything the site connects to. If you don't have words yet, I'll send you a simple list of what each page needs.",
      },
      {
        q: 'Who owns the site?',
        a: "You do, once it's paid for. The domain, the hosting and every account are in your name.",
      },
      {
        q: 'Can I change things myself?',
        a: 'Yes. Webflow, WordPress and Shopify sites come with a short walkthrough, so you can change text and photos. For anything bigger there is the care plan, or I quote it.',
      },
      {
        q: 'What does hosting cost?',
        a: 'It depends on the platform, and you pay the provider directly. I give you the exact cost in the quote, so there are no surprises later.',
      },
      {
        q: 'Do you only work in London?',
        a: 'No. Everything works over video calls and email, so you can be anywhere.',
        link: { href: LONDON_PAGE, label: 'In London? We can meet in person' },
      },
    ],
  },
  toolkit: {
    caption: 'Lanterns drift up from the workshop. Every one carries a tool I reach for.',
  },
  journey: {
    caption: 'The long road. Quiet, a bit lonely, and worth it.',
    next: 'Next chapter: your project?',
  },
  charities: {
    caption: 'A lamp left on in the village hall window.',
    lead: "I build websites for charities and community groups, and they get 20% off every package. If that's you, tell me what you need and I'll send you a quote.",
    steps: [
      {
        title: 'Tell me about your group',
        text: "Who you are, what the site needs to do and when you'd like it.",
      },
      {
        title: 'I send a reduced quote',
        text: "Registered charities, and volunteer groups that aren't registered, get 20% off my usual prices.",
      },
      {
        title: 'We get building',
        text: 'The same careful build as any other project, from the first call to launch.',
      },
    ],
    email: 'Email about your group',
  },
  contact: {
    caption: 'First light, and the cat slept through all of it.',
    lead: "Tell me about your business or charity and what you need, and we'll work out a fixed price on a short call.",
    book: 'Book a free 15-minute call',
    // the enquiry form has no server behind it: sending opens the visitor's own email app with the answers
    // filled in, so nothing is stored here and the privacy notice stays simple
    formOr: 'or tell me about it here',
    form: {
      name: 'Your name',
      org: 'Business or charity',
      need: 'What do you need?',
      needs: [
        'Starter website',
        'Business website',
        'Online shop',
        'A bigger build',
        'Care plan for a site I have',
        'Not sure yet',
      ],
      budget: 'Rough budget',
      budgets: [
        'Under £1,000',
        '£1,000 - £2,000',
        '£2,000 - £5,000',
        '£5,000 or more',
        'Not sure yet',
      ],
      // the no-break space keeps "(20% off)" on one line
      charity: "We're a charity or volunteer group (20% off)",
      message: 'Tell me a bit about it',
      send: 'Write the email',
      note: 'Opens your email app with this filled in, ready to send.',
      privacy: 'How I handle your details',
    },
    or: 'or write to me directly',
    copy: 'Copy',
    copied: 'Copied!',
    copyFailed: 'Press Ctrl or Cmd + C',
  },
};

// the service pages (data/servicePages.js), linked from their own nav and footer and from the home
// page's services cards, charities chapter and footer. menu: false keeps a page out of the top menu (the
// london page is linked from the footers and the home page's "Do you only work in London?" answer)
export const SERVICE_LINKS = [
  { key: 'charities', href: '/charities', label: 'Charities' },
  { key: 'small-business', href: '/small-business-websites', label: 'Small businesses' },
  { key: 'online-shops', href: '/online-shops', label: 'Online shops' },
  { key: 'london', href: LONDON_PAGE, label: 'London', menu: false },
];

export const FOOTER = {
  privacy: { href: '/privacy', label: 'Privacy' },
  terms: { href: '/terms', label: 'Terms' },
  paintedWith: 'Painted with',
  stack: ['React', 'Three.js', 'GSAP', 'Tailwind'],
  backToTop: 'Back to top ↑',
};
