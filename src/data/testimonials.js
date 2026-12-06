// quotes from clients only (the site is freelance, so no colleague quotes). the first is shown larger.
// a slot with no quote and name stays hidden on the live site (a dashed box in `npm run dev`).
// write the quote without quote marks, the site adds them. a blank line starts a new paragraph
//   kind     'client' (the first one is the featured card)
//   quote    what they said
//   name     who said it
//   role     job title
//   company  where they work

// set this to false to hide the whole "What clients say" section
export const SHOW_TESTIMONIALS = true;

export const TESTIMONIALS = [
  {
    kind: 'client',
    quote: `I am so pleased to have met Vidura. As a former owner of a design and technology company, I can confidently say that his combination of creative design and technical expertise is a rare find. He's incredibly thoughtful, meticulous and faultless when working to a brief, yet equally capable of introducing exceptional creative touches that help elevate the finished work.

Vidura is generous with his time, genuinely committed to his clients' best interests and delivers at an impressive pace without compromising quality. His enthusiasm for continually learning and developing his skills is very evident. I have absolutely no hesitation in recommending Vidura; he is an absolute pleasure to work with.`,
    name: 'Matthew Breakwell',
    role: 'Client',
    company: 'WillPower Alliance',
  },
];
