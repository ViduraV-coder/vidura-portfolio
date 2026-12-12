// the service pages (/charities, /small-business-websites, /online-shops, /web-developer-london): their words, prices and
// which projects they show. prices and project details come from site.js and work.js, so a change there
// shows up here too. the pages are built once into plain html (scripts/prerender.mjs) and run no script
import { CHARITY_MAIL, CHARITY_OFF, COPY, SITE } from './site';
import { PROJECTS } from './work';

const ORIGIN = 'https://viduvish.dev';
const pkg = (name) => COPY.services.packages.find((p) => p.name === name);
const faq = (q) => COPY.services.faq.find((f) => f.q === q);
const project = (slug) => PROJECTS.find((p) => p.slug === slug);
const carePlan = COPY.services.extras.find((x) => x.name === 'Care plan');

// "£500 - £1,400" -> "£400 - £1,120" for 20% off. whole pounds, rounded
const money = (n) => `£${n.toLocaleString('en-GB')}`;
export const lessCharity = (price) =>
  price.replace(/£([\d,]+)/g, (_, n) =>
    money(Math.round(Number(n.replaceAll(',', '')) * (1 - CHARITY_OFF / 100))),
  );

const STARTER = pkg('Starter website');
const BUSINESS = pkg('Business website');
const SHOP = pkg('Online shop');

const NOTE = 'Every project still gets a fixed quote after the call.';

// the last two questions on every page: working from abroad, and paying
const WORLD = (we) => [
  {
    q: 'Do you work with clients outside the UK?',
    a: "Yes. I'm based in London and work with clients anywhere, all remotely. We talk by video call, and the booking page shows times in your own time zone. Prices depend on your country, so after the call I'll give you a fixed quote in your currency.",
  },
  {
    q: we ? 'How do we pay?' : 'How do I pay?',
    a: "By invoice through PayPal, and paying by card is fine. It's 50% to start and 50% at launch. I'm not VAT registered, so there's no VAT to add.",
  },
];

const charities = {
  key: 'charities',
  path: '/charities',
  theme: 'char',
  title: 'Websites for charities and community groups · Vidura Vishwanath',
  description: `Websites for charities and volunteer groups, built by one freelance developer in London. Fixed prices, ${CHARITY_OFF}% off for charities.`,
  serviceName: 'Websites for charities and community groups',
  label: 'Services - charities',
  heading: ['Websites for ', 'good causes'],
  line: COPY.charities.caption,
  intro: `Your site has a job to do: tell people what you do, and make it easy to get in touch or sign up. I build sites for charities and community groups, from a single page to a full site, and every package is ${CHARITY_OFF}% off for registered charities, non-profits and volunteer groups that aren't registered.`,
  badge: `${CHARITY_OFF}% off every package`,
  setting: 'Dusk, lanterns rising over the village hall',
  whatTitle: 'What your site can do',
  what: [
    ['A clear page about you', 'What you do, who you help and how to reach you, in plain words.'],
    ['A contact form', 'Messages go straight to the inbox you choose.'],
    ['Volunteer and sign-up forms', 'People can offer to help or join in without a phone call.'],
    ['News and events', 'Pages you can update yourself, with a short walkthrough at launch.'],
    [
      'Works on every phone',
      'Most visitors will find you on a phone, so it is built for that first.',
    ],
    ['A privacy policy in plain English', 'So people know what happens to the details they send.'],
  ],
  pricesTitle: `Prices, with the ${CHARITY_OFF}% already taken off`,
  packages: [
    {
      ...STARTER,
      price: lessCharity(STARTER.price),
      was: `${STARTER.price} before the discount`,
      line: `${lessCharity('£500')} for a one-page site, with a contact form to your inbox, working on phones, launched on your domain. Up to ${lessCharity('£1,400')} for five pages.`,
      like: null,
    },
    {
      ...BUSINESS,
      price: lessCharity(BUSINESS.price),
      was: `${BUSINESS.price} before the discount`,
      line: 'For groups with several services, events or volunteers to organise.',
      like: null,
    },
  ],
  priceNote: `Selling things too, like a charity shop? An online shop is from ${lessCharity(SHOP.price)} with the discount. ${NOTE}`,
  // the projects are businesses, not charities, so this page has none
  work: [],
  faq: [
    {
      q: 'Do we need to be a registered charity?',
      a: `No. Registered charities and non-profits, in the UK or anywhere else, and volunteer groups that aren't registered, get ${CHARITY_OFF}% off my usual prices.`,
    },
    faq('How long does a site take?'),
    { ...faq('Can I change things myself?'), q: 'Can we change things ourselves?' },
    faq('Who owns the site?'),
    ...WORLD(true),
  ],
  ctaTitle: ['Tell me about your ', 'group'],
  ctaText: `Who you are, what the site needs to do and when you'd like it. I'll send you a quote with the ${CHARITY_OFF}% taken off.`,
  mail: { href: CHARITY_MAIL, label: COPY.charities.email },
};

const smallBusiness = {
  key: 'small-business',
  path: '/small-business-websites',
  theme: 'biz',
  title: 'Websites for small businesses · Vidura Vishwanath',
  description:
    'Websites for small businesses that bring in enquiries and bookings. Fixed prices from £500, built by one freelance developer in London.',
  serviceName: 'Websites for small businesses',
  label: 'Services - small businesses',
  heading: ['A website that ', 'brings in work'],
  line: COPY.services.caption,
  intro:
    'Most small businesses need a site that answers the first questions and turns a visitor into a call, a booking or a message. I build them on Webflow, WordPress or by hand, and you talk to me from the first call to launch.',
  badge: 'Fixed prices from £500',
  setting: 'Blue hour on the high street',
  whatTitle: 'What you get',
  what: [
    ['A page for each service', 'So people find the exact thing they searched for.'],
    ['Enquiry and booking forms', 'Requests arrive in your inbox, ready to answer.'],
    ['WhatsApp and online booking', 'Customers reach you the way they already like to.'],
    ['Leads into your CRM', 'Every enquiry lands where you track your work.'],
    ['Works on every phone', 'Built for phones first, then tablets and desktops.'],
    ['Easy to find on Google', 'Basic SEO, launched on your own domain.'],
  ],
  pricesTitle: 'Prices',
  packages: [STARTER, BUSINESS],
  priceNote: `Care plan ${carePlan.price}: updates, backups, security checks and up to 1 hour of changes. ${NOTE}`,
  workTitle: 'Sites like this I have built',
  work: [project('st-anthonys'), project('fletching')],
  faq: [
    faq('How long does a site take?'),
    faq('What do you need from me?'),
    faq('Can I change things myself?'),
    faq('What does hosting cost?'),
    ...WORLD(false),
  ],
  ctaTitle: ['Tell me about your ', 'business'],
  ctaText: "Tell me what you need, and we'll work out a fixed price on a short call.",
  mail: { href: `mailto:${SITE.email}`, label: 'Email me instead' },
};

const onlineShops = {
  key: 'online-shops',
  path: '/online-shops',
  theme: 'shop',
  title: 'Online shops for small businesses · Vidura Vishwanath',
  description:
    'Online shops on WooCommerce or Shopify, with card payments and products you can add yourself. Fixed prices from £2,200.',
  serviceName: 'Online shops for small businesses',
  label: 'Services - online shops',
  heading: ['Sell your products ', 'online'],
  line: 'The shop lights stay on after dark.',
  intro:
    'An online shop should be easy to buy from and easy for you to run. I set up WooCommerce or Shopify with your products, categories and card payments, then show you how to add products yourself.',
  badge: `Fixed prices from ${SHOP.price}`,
  setting: 'A rainy night market',
  whatTitle: 'What you get',
  what: [
    ['WooCommerce or Shopify', 'Whichever suits how you sell, set up and ready.'],
    ['Products and categories', 'Laid out so people find things quickly.'],
    ['Cart and card payments', 'A checkout that works well on a phone.'],
    ['Add products yourself', 'A short walkthrough at launch, so you are not waiting on me.'],
    ['Works on every phone', 'Built for phones first, then tablets and desktops.'],
    ['Easy to find on Google', 'Basic SEO, launched on your own domain.'],
  ],
  pricesTitle: 'Prices',
  packages: [
    SHOP,
    {
      name: carePlan.name,
      price: carePlan.price.split(' ')[0],
      per: carePlan.price.split(' ').slice(1).join(' '),
      range: true,
      line: 'Keeps the shop running after launch, so you can get on with selling.',
      items: [
        'Updates and backups',
        'Security checks',
        'Up to 1 hour of changes every month',
        "Cancel with 30 days' notice",
      ],
      like: 'Optional',
    },
  ],
  priceNote: `Bigger or custom builds are quoted per project, usually from £5,000. ${NOTE}`,
  workTitle: 'Shops I have built',
  work: [project('purehydro'), project('imedra')],
  faq: [
    faq('How long does a site take?'),
    faq('Can I change things myself?'),
    faq('What does hosting cost?'),
    faq('Who owns the site?'),
    ...WORLD(false),
  ],
  ctaTitle: ['Tell me about your ', 'shop'],
  ctaText: "What you sell and how many products, and we'll work out a fixed price on a short call.",
  mail: { href: `mailto:${SITE.email}`, label: 'Email me instead' },
};

// for people searching for a developer in london: every package, and the london client
const london = {
  key: 'london',
  path: '/web-developer-london',
  theme: 'biz',
  title: 'Web developer in London · Vidura Vishwanath',
  description:
    'Freelance web developer in London building websites and online shops for small businesses and charities. Meet in person or by video call. Fixed prices from £500.',
  serviceName: 'Web developer in London',
  label: 'Services - London',
  heading: ['A web developer in ', 'London'],
  line: 'Close enough for a coffee, happy on a call.',
  intro:
    "I'm a freelance web developer in London. I build websites for small businesses, charities and online shops, and I build every site myself. We can meet in person in London or talk by video call, whichever suits you.",
  badge: `Fixed prices from £500`,
  setting: 'Golden hour on a London canal',
  // london first, then the uk, then anywhere
  areaServed: [
    { '@type': 'City', name: 'London' },
    { '@type': 'Country', name: 'United Kingdom' },
    { '@type': 'Place', name: 'Worldwide' },
  ],
  whatTitle: 'What you get',
  what: [
    ['Meet in person or by video', 'A coffee in London or a call, whichever suits you.'],
    ['One person, start to finish', 'You talk to the person who builds your site.'],
    ['Sites that bring in work', 'Enquiry and booking forms, straight to your inbox.'],
    ['Online shops', 'Shopify or WooCommerce, with products you add yourself.'],
    ['Works on every phone', 'Built for phones first, then tablets and desktops.'],
    ['Easy to find on Google', 'Basic SEO, so people nearby can find you.'],
  ],
  pricesTitle: 'Prices',
  // the "like ..." lines name projects outside london, so they stay off this page
  packages: [STARTER, BUSINESS, SHOP].map((k) => ({ ...k, like: undefined })),
  priceNote: `Charities and volunteer groups get ${CHARITY_OFF}% off every package. Care plan ${carePlan.price}: updates, backups, security checks and up to 1 hour of changes. ${NOTE}`,
  workTitle: 'A London site I have built',
  work: [project('willpower')],
  faq: [
    {
      q: 'Can we meet in person?',
      a: "Yes, if you're in or near London. We can meet for a coffee to talk it through, or do it all by video call if that's easier.",
    },
    faq('How long does a site take?'),
    faq('What do you need from me?'),
    faq('Can I change things myself?'),
    faq('What does hosting cost?'),
    ...WORLD(false),
  ],
  ctaTitle: ['Tell me about your ', 'project'],
  ctaText: "Tell me what you need, and we'll work out a fixed price, over a coffee or on a call.",
  mail: { href: `mailto:${SITE.email}`, label: 'Email me instead' },
};

// the browser bar colour on phones, the page's own background (service.css)
const THEME_COLOR = { char: '#1E1030', biz: '#0C1530', shop: '#06171C' };

export const SERVICE_PAGES = [charities, smallBusiness, onlineShops, london].map((p) => ({
  ...p,
  themeColor: THEME_COLOR[p.theme],
  url: `${ORIGIN}${p.path}`,
  file: `${p.path.slice(1)}.html`,
}));

// the links between the three pages live in site.js, so the home page can link to them without loading
// the words above
export { SERVICE_LINKS } from './site';
