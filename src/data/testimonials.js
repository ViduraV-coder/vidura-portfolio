// quotes from people I've worked with. three slots: the first is the client's and shown larger, the other two
// are colleagues. a slot with no quote and name stays hidden on the live site (a dashed box in `npm run dev`).
// write the quote without quote marks, the site adds them. a blank line starts a new paragraph
//   kind     'client' (the featured card, keep it first) or 'colleague'
//   quote    what they said
//   name     who said it
//   role     job title
//   company  where they work

// set this to false to hide the whole "What people say" section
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
  {
    kind: 'colleague',
    quote: `I really appreciate how well you bring my UI/UX designs to life. You do an amazing job turning my designs into fully functional, responsive interfaces while making sure the animations and interactions feel just right.

It's great to see how you combine your technical skills with an understanding of the design itself. Working with you has been a great experience, and I'm genuinely impressed with the quality of your work.`,
    name: 'Hashen Tharindu',
    role: 'Graphic Designer, UI/UX',
    company: 'Squarecle',
  },
  {
    kind: 'colleague',
    quote: `Vidura is a developer I trust completely. We've teamed up on many websites and backend builds, and he consistently brings deep skill, steady follow-through, and a genuine appetite for finding better ways to solve problems. Long before AI tools came along, his creativity helped us ship front-end features that stood out. I'd recommend him to anyone without a second thought.`,
    name: 'Dilsara Kulasinghe',
    role: 'Founder & Principal Solutions Architect',
    company: 'Tetrad Global (Pvt) Ltd',
  },
];
