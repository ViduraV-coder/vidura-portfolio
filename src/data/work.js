import { IMG } from '../assets';

// screenshots: drop a picture of each site in src/assets/shots/ named after the slug (st-anthonys.webp,
// purehydro.png...) and it replaces the wireframe. use the whole home page as one tall picture, the card
// scrolls through it on hover
const shots = import.meta.glob('../assets/shots/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
});
const shot = (slug) => {
  const match = Object.entries(shots).find(([path]) => path.includes(`/${slug}.`));
  return match ? match[1] : null;
};

// smaller copies for phones (640px wide) in shots/phone/, made from the big ones. a site without one just
// uses the big picture everywhere
const phoneShots = import.meta.glob('../assets/shots/phone/*.webp', {
  eager: true,
  import: 'default',
});
const phoneShot = (slug) => {
  const match = Object.entries(phoneShots).find(([path]) => path.includes(`/${slug}.`));
  return match ? match[1] : null;
};

// optional per project:
//   delivered  short list of what was built, shown under the description
//   result     what the site did for the client, as they told it (a figure only once they confirm one).
//              null until there is one, the card adds a "Result" line by itself when it is filled in
//   wip        what is still being built, e.g. 'Community forum and events to come'. adds a "Work in
//              progress" marker to the card, leave it out once the site is finished
// wide screens use a 12-column grid and `span` is how many columns a card takes: two cards share a row
// (7 + 5 or 5 + 7) or one takes all 12. at 1000px and narrower the cards become one row you swipe through,
// so adding a project does not make the page any longer there
const LIST = [
  {
    n: '01',
    slug: 'willpower',
    title: 'WillPower Alliance',
    domain: 'willpoweralliance.co.uk',
    url: 'https://willpoweralliance.co.uk',
    desc: 'Began as the site for a BBC Broadcasting House event, now rebuilt as a community site for people affected by power of attorney abuse.',
    delivered: [
      'Two ways in: the survey or sharing your story',
      'Contact form with a consent step and a thank-you page',
      'Plain-English privacy policy and a custom 404',
    ],
    result:
      'A hub where people affected by power of attorney abuse can reach out and find each other',
    wip: 'Community forum and events to come',
    tags: ['Framer', 'Custom React components'],
    backdrop: IMG.workWillpower,
    backdropPosition: '50% 100%',
    span: 12,
    height: 540,
    wide: true,
    wire: ['#9A6CE0', '#4A2C9E'],
    screenshot: shot('willpower'),
  },
  {
    n: '02',
    slug: 'st-anthonys',
    title: "St. Anthony's Service",
    domain: 'stanthonysservice.lk',
    url: 'https://stanthonysservice.lk',
    desc: 'A multi-page Webflow site for a home and business repair company: CCTV, solar, AC and appliances.',
    delivered: [
      'Service pages and an FAQ',
      'WhatsApp and online booking enquiries',
      'Leads wired into GoHighLevel',
    ],
    result: 'More leads',
    tags: ['Webflow', 'GoHighLevel', 'JavaScript'],
    backdrop: IMG.workAnthony,
    backdropPosition: '62% 50%',
    span: 7,
    height: 680,
    wide: false,
    wire: ['#FFB070', '#E0577A'],
    screenshot: shot('st-anthonys'),
  },
  {
    n: '03',
    slug: 'purehydro',
    title: 'Purehydro',
    domain: 'purehydro.lk',
    url: 'https://purehydro.lk',
    desc: 'A Webflow site with the enquiry forms and data handling set up behind it.',
    delivered: [
      'Responsive Webflow build',
      'Enquiries routed into the CRM',
      'Data handling on Supabase',
    ],
    result: 'More international reach, and 24% more local reach',
    tags: ['Webflow', 'GoHighLevel', 'Supabase', 'JavaScript'],
    backdrop: IMG.workPurehydro,
    backdropPosition: '72% 50%',
    span: 5,
    height: 680,
    wide: false,
    wire: ['#3FC2B6', '#1B6C86'],
    screenshot: shot('purehydro'),
  },
  {
    n: '04',
    slug: 'fletching',
    title: 'Fletching Logistics',
    domain: 'fletching.co',
    url: 'https://fletching.co',
    desc: 'A multi-page Webflow site for a Colombo freight forwarder and customs broker.',
    delivered: [
      'A page for each of 6 services',
      'Shipment tracking and quote forms',
      'Lead routing across 3 tools',
    ],
    result: 'More reach, and freight tracking that is easy for customers to use',
    tags: ['Webflow', 'GoHighLevel', 'Supabase', 'Make'],
    backdrop: IMG.workFletching,
    backdropPosition: '50% 50%',
    span: 5,
    height: 680,
    wide: false,
    wire: ['#4FA8E8', '#1A3E8C'],
    screenshot: shot('fletching'),
  },
  {
    n: '05',
    slug: 'imedra',
    title: 'Imedra Healthcare',
    domain: 'imedra.lk',
    url: 'https://imedra.lk',
    desc: 'A WordPress and WooCommerce store for a Colombo healthcare importer and the local agent for NOW Foods.',
    delivered: [
      'Product categories, cart and wishlist',
      'A partners page',
      'Custom JavaScript on WooCommerce',
    ],
    result: '30% more reach',
    tags: ['WordPress', 'WooCommerce', 'JavaScript'],
    backdrop: IMG.workImedra,
    backdropPosition: '50% 50%',
    span: 7,
    height: 680,
    wide: false,
    wire: ['#8E5BD0', '#4B2A86'],
    screenshot: shot('imedra'),
  },
  {
    n: '06',
    slug: 'natyadarshitha',
    title: 'Natyadarshitha',
    domain: 'natyadarshitha.com',
    url: 'https://natyadarshitha.com',
    desc: 'A WordPress site about Bharatanatyam, the classical Indian dance form.',
    delivered: ['Theory and practice sections', 'Blog and learning resources', 'Photo gallery'],
    result:
      'There was no site like it. Now Bharatanatyam can be learnt online, theory and practice in one place',
    tags: ['WordPress'],
    backdrop: IMG.workNatya,
    backdropPosition: '50% 100%', // the dancer and the rangoli are at the bottom of the painting
    span: 12,
    height: 540,
    wide: true,
    flip: true, // frame on the left, text on the right
    wire: ['#F0A04B', '#8A2C4C'],
    screenshot: shot('natyadarshitha'),
  },
];

export const PROJECTS = LIST.map((p) => ({ ...p, screenshotPhone: phoneShot(p.slug) }));
