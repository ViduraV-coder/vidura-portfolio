// class strings used by more than one component
// the glass-look outline button (GitHub, LinkedIn, the charity links)
export const GHOST_BUTTON =
  'rounded-full border border-[rgba(243,233,210,0.4)] bg-[rgba(10,13,34,0.6)] px-6 py-[13px] text-[16px] font-bold text-cream backdrop-blur-[10px]';

// the big amber "Book a free 15-minute call" button
export const BOOK_BUTTON =
  'inline-flex items-center gap-3 rounded-full bg-accent px-8 py-[18px] text-[18px] font-bold text-ink shadow-[0_16px_36px_-14px_rgba(255,181,71,0.6)] max-ph:px-6 max-ph:py-4 max-ph:text-[17px]';

// frosted panel for services, the faq and charities. navy tint under the glass so the words stay readable
// over the stars. add a max-w-[...] where it is used
export const GLASS_PANEL =
  'relative z-1 mx-auto rounded-[32px] border border-[rgba(255,255,255,0.16)] p-[44px_48px] shadow-[0_24px_48px_-26px_rgba(0,0,0,0.8)] backdrop-blur-[14px] [background:linear-gradient(rgba(10,14,40,0.46),rgba(10,14,40,0.46)),rgba(255,255,255,0.08)] max-tab:p-[36px_30px] max-ph:rounded-3xl max-ph:p-[28px_20px]';

// small boxed card inside a panel (charity steps, how it works)
export const STEP_CARD = 'rounded-[20px] border border-white/14 bg-white/7 px-[22px] py-5';
