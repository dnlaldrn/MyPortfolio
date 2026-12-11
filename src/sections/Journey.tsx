import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Section from '../components/Section';
import { journey } from '../data';

// Fixed tilt and drop per photo so the pile looks hand-scattered but never reshuffles.
const tilt = [-6, 4, -3, 7, -8, 2, 5, -4, 3, -7, 6, -2, 8, -5, 1, -6];
const drop = [0, 10, -6, 14, 4, -10, 8, -4, 12, -8, 6, 10, -12, 4, -6, 8];

const roundButton =
  'grid size-11 shrink-0 place-items-center rounded-full transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

function Chevron({ d }: { d: string }) {
  return (
    <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

function Lightbox({ index, onClose, onStep }: { index: number; onClose: () => void; onStep: (dir: 1 | -1) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = journey[index];
  const n = journey.length;

  // Latest handlers in a ref, so the effect below runs once per opening (focus, scroll lock, keys).
  const handlers = useRef({ onClose, onStep });
  handlers.current = { onClose, onStep };

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handlers.current.onClose();
      else if (e.key === 'ArrowRight') handlers.current.onStep(1);
      else if (e.key === 'ArrowLeft') handlers.current.onStep(-1);
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/85 p-4 sm:p-6">
      <button type="button" aria-label="Close preview" tabIndex={-1} onClick={onClose} className="absolute inset-0 cursor-zoom-out" />
      <div role="dialog" aria-modal="true" aria-label={`Day ${index + 1} of ${n}`} className="relative flex max-w-full flex-col items-center gap-3.5">
        <div className="flex items-center gap-2 sm:gap-4">
          <button type="button" aria-label="Previous photo" onClick={() => onStep(-1)} className={`${roundButton} bg-white/15 text-white hover:bg-white/25`}>
            <Chevron d="m15 18-6-6 6-6" />
          </button>
          <div className="rounded-md bg-white p-2.5 pb-3.5 shadow-2xl">
            <img
              src={item.image}
              alt={`Day ${index + 1} of my coding journey`}
              className="block aspect-[244/265] w-[min(420px,62vw)] rounded-[3px] object-cover"
            />
          </div>
          <button type="button" aria-label="Next photo" onClick={() => onStep(1)} className={`${roundButton} bg-white/15 text-white hover:bg-white/25`}>
            <Chevron d="m9 18 6-6-6-6" />
          </button>
        </div>
        <div className="flex items-center gap-4 text-sm text-stone-200">
          <span>
            Day {index + 1} / {n}
          </span>
          <a href={item.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline-offset-4 hover:underline">
            Watch on TikTok ↗
          </a>
        </div>
        <button
          ref={closeRef}
          type="button"
          aria-label="Close preview"
          onClick={onClose}
          className={`${roundButton} absolute -top-2 -right-2 bg-white text-stone-900 focus-visible:outline-accent`}
        >
          <svg className="size-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default function Journey() {
  const [open, setOpen] = useState(-1);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const n = journey.length;

  const close = () => {
    const last = open;
    setOpen(-1);
    triggers.current[last]?.focus();
  };
  const step = (dir: 1 | -1) => setOpen((i) => (i + dir + n) % n);

  return (
    <Section
      id="gallery"
      title="Gallery"
      delay={560}
      aside={<p className="text-[13px] text-stone-600">{n} days of my coding journey · tap a photo to enlarge</p>}
    >
      <div className="flex flex-wrap justify-center rounded-[18px] border border-dashed border-stone-300 bg-stone-100 px-3 pt-7 pb-9">
        {journey.map((j, i) => (
          <button
            key={j.url}
            ref={(el) => {
              triggers.current[i] = el;
            }}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Day ${i + 1} of ${n}, enlarge photo`}
            style={{ '--r': `${tilt[i % tilt.length]}deg`, '--y': `${drop[i % drop.length]}px` } as CSSProperties}
            className="relative -mx-1.5 -my-1 w-[104px] cursor-zoom-in rounded bg-white p-1.5 pb-[18px] shadow-[0_4px_12px_rgba(28,25,23,0.14)] transition duration-200 [transform:rotate(var(--r))_translateY(var(--y))] hover:z-10 hover:shadow-[0_14px_30px_rgba(28,25,23,0.22)] hover:[transform:rotate(0deg)_scale(1.14)] focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-accent focus-visible:[transform:rotate(0deg)_scale(1.14)] motion-reduce:transition-none"
          >
            <img src={j.image} alt="" loading="lazy" className="block aspect-[244/265] w-full rounded-[2px] object-cover" />
            <span className="absolute inset-x-0 bottom-[3px] text-center text-[10px] text-stone-600">Day {i + 1}</span>
          </button>
        ))}
      </div>
      {open >= 0 && <Lightbox index={open} onClose={close} onStep={step} />}
    </Section>
  );
}
