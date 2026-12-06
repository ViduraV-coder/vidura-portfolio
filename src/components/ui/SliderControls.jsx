const ARROW = {
  prev: <path d="M13 8H3.5M7.5 4l-4 4 4 4" />,
  next: <path d="M3 8h9.5M8.5 4l4 4-4 4" />,
};

function Arrow({ dir, label, controls, off, onClick }) {
  return (
    <button
      className="flex size-12 shrink-0 touch-manipulation items-center justify-center rounded-full border border-[rgba(255,255,255,0.28)] bg-[rgba(10,14,40,0.62)] text-cream backdrop-blur-[10px] [transition:border-color_0.2s,opacity_0.2s,transform_0.15s] hover:border-honey active:scale-95 aria-disabled:cursor-default aria-disabled:opacity-35 aria-disabled:hover:border-[rgba(255,255,255,0.28)]"
      type="button"
      aria-label={label}
      aria-controls={controls}
      aria-disabled={off}
      onClick={() => {
        if (!off) onClick();
      }}
    >
      <svg
        className="size-4"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {ARROW[dir]}
      </svg>
    </button>
  );
}

// the arrows, a "02 / 06" counter with the name of the card in front, and a small progress bar.
// used while the work cards (tablets and phones) or the toolkit cards (phones) are a slider
export default function SliderControls({
  index,
  total,
  title,
  controls,
  onPrev,
  onNext,
  noun = 'project',
}) {
  const pad = (n) => String(n).padStart(2, '0');
  return (
    <div className="mt-1 flex items-center justify-between gap-4">
      <Arrow
        dir="prev"
        label={`Previous ${noun}`}
        controls={controls}
        off={index === 0}
        onClick={onPrev}
      />
      <div className="min-w-0 flex-1 text-center [text-shadow:0_1px_8px_rgba(5,8,24,0.85)]">
        {/* polite so a screen reader says which card is in front after the arrows are used */}
        <p
          className="m-0 font-mono text-[13px] tracking-[0.14em] text-honey"
          aria-live="polite"
          aria-atomic="true"
        >
          {pad(index + 1)} / {pad(total)}
          <span className="mt-0.5 block truncate font-body text-[15px] tracking-normal text-[rgba(243,233,210,0.9)]">
            {title}
          </span>
        </p>
        <div
          className="mx-auto mt-3 h-[3px] w-full max-w-[220px] overflow-hidden rounded-full bg-[rgba(243,233,210,0.2)]"
          aria-hidden="true"
        >
          <span
            className="block h-full rounded-full bg-honey [transition:transform_0.3s_ease]"
            style={{ width: `${100 / total}%`, transform: `translateX(${index * 100}%)` }}
          />
        </div>
      </div>
      <Arrow
        dir="next"
        label={`Next ${noun}`}
        controls={controls}
        off={index === total - 1}
        onClick={onNext}
      />
    </div>
  );
}
