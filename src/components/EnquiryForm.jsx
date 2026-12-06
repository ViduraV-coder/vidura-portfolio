import { COPY, SITE } from '../data/site';

const F = COPY.contact.form;

// box-border: the page has no tailwind reset, so without it the padding and border would sit outside
// w-full and push the boxes past the form's edge
const FIELD =
  'mt-1.5 box-border w-full rounded-2xl border border-[rgba(255,255,255,0.22)] bg-[rgba(10,14,40,0.55)] px-4 py-3 font-body text-[16px] text-cream outline-none [transition:border-color_0.2s] placeholder:text-[rgba(243,233,210,0.5)] focus:border-honey';
const LABEL = 'block text-left text-[14px] font-bold text-[#fff5e2]';

// the browser's own dropdown arrow sits against the edge and padding doesn't move it everywhere (iOS Safari),
// so it is hidden and this chevron sits 16px in, with room left for it in the text
function Select({ children, ...props }) {
  return (
    <span className="relative block">
      <select className={`${FIELD} cursor-pointer appearance-none pr-12`} {...props}>
        {children}
      </select>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-4 mt-[3px] size-4 -translate-y-1/2 text-honey"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 6l4 4 4-4" />
      </svg>
    </span>
  );
}

// no server behind this: on send it builds an email from the answers and opens the visitor's own email
// app (the CSP's form-action 'self' would block a mailto: action, so it is done in script)
export default function EnquiryForm() {
  const onSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key) => String(data.get(key) || '').trim();
    const org = value('org');
    const charity = data.get('charity') === 'on';
    const subject = `Website enquiry${org ? ` from ${org}` : ''}`;
    const details = [
      `Name: ${value('name')}`,
      org && `Business or charity: ${org}`,
      `What I need: ${value('need')}`,
      `Rough budget: ${value('budget')}`,
      charity && "We're a charity or volunteer group, so the 20% charity discount applies.",
    ].filter(Boolean);
    const body = ['Hi Vidura,', '', value('message'), '', ...details].join('\n');
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form
      data-reveal
      className="mx-auto mt-4 grid max-w-[620px] grid-cols-2 gap-x-4 gap-y-4 rounded-[28px] border border-[rgba(255,255,255,0.16)] bg-[rgba(30,8,44,0.72)] p-[28px_30px] text-left shadow-[0_24px_48px_-26px_rgba(0,0,0,0.8)] max-ph:grid-cols-1 max-ph:p-[22px_18px]"
      onSubmit={onSubmit}
    >
      <label className={LABEL}>
        {F.name}
        <input className={FIELD} name="name" autoComplete="name" required />
      </label>
      <label className={LABEL}>
        {F.org}
        <input className={FIELD} name="org" autoComplete="organization" />
      </label>
      <label className={LABEL}>
        {F.need}
        <Select name="need" defaultValue={F.needs[0]}>
          {F.needs.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </Select>
      </label>
      <label className={LABEL}>
        {F.budget}
        <Select name="budget" defaultValue={F.budgets[F.budgets.length - 1]}>
          {F.budgets.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </Select>
      </label>
      <label className={`${LABEL} col-span-full`}>
        {F.message}
        <textarea className={`${FIELD} min-h-[120px] resize-y`} name="message" required />
      </label>
      <label className="col-span-full flex items-center gap-3 text-left text-[15px] text-[#fff5e2]">
        <input className="size-5 shrink-0 accent-[#ffb547]" type="checkbox" name="charity" />
        {F.charity}
      </label>
      <div className="col-span-full flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="submit"
          className="rounded-full border-0 bg-accent px-7 py-3.5 text-[16px] font-bold text-ink shadow-[0_16px_36px_-14px_rgba(255,181,71,0.6)]"
        >
          {F.send}
        </button>
        <p className="m-0 flex-1 basis-[220px] text-[14px] leading-[1.5] text-[rgba(255,245,226,0.85)]">
          {F.note}{' '}
          <a className="text-honey underline underline-offset-2" href="/privacy">
            {F.privacy}
          </a>
          .
        </p>
      </div>
    </form>
  );
}
