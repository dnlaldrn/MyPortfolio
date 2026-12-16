import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { journey } from '../data';

// Fixed tilt and drop per photo so the pile looks hand-scattered but never reshuffles.
const tilt = [-8, 5, -4, 8, -6];
const drop = [4, -12, 13, -7, 5];

const roundButton =
  'grid size-11 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-white/20 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

function Chevron({ d }: { d: string }) {
  return (
    <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

function Lightbox({ index, onClose, onStep }: { index: number; onClose: () => void; onStep: (dir: 1 | -1) => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const item = journey[index];

  useEffect(() => {
    const dialog = dialogRef.current!;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label={`Photo ${index + 1} of ${journey.length}`}
      className="fixed inset-0 m-auto w-[min(96vw,70rem)] max-w-none max-h-dvh overflow-y-auto bg-black p-2 text-white backdrop:bg-black"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') onStep(1);
        if (event.key === 'ArrowLeft') onStep(-1);
      }}
    >
      <div className="flex items-center justify-between gap-4 pb-2">
        <span aria-live="polite" className="text-sm tabular-nums">Photo {index + 1} / {journey.length}</span>
        <button type="button" autoFocus aria-label="Close preview" onClick={onClose} className={roundButton}>
          <Chevron d="m6 6 12 12M18 6 6 18" />
        </button>
      </div>
      <img src={item.image} alt={item.alt} className="mx-auto h-[min(69dvh,calc(100dvh-9rem),54rem)] w-full object-contain" />
      <div className="mt-3 flex items-center justify-between gap-3">
        <button type="button" aria-label="Previous photo" onClick={() => onStep(-1)} className={roundButton}>
          <Chevron d="m15 18-6-6 6-6" />
        </button>
        <p className="text-center text-sm text-neutral-200">{item.alt}</p>
        <button type="button" aria-label="Next photo" onClick={() => onStep(1)} className={roundButton}>
          <Chevron d="m9 18 6-6-6-6" />
        </button>
      </div>
    </dialog>
  );
}

export default function Journey() {
  const [open, setOpen] = useState(-1);
  const opener = useRef<HTMLButtonElement | null>(null);
  const n = journey.length;

  useEffect(() => {
    if (open === -1) opener.current?.focus({ preventScroll: true });
  }, [open]);

  const close = () => setOpen(-1);
  const step = (dir: 1 | -1) => setOpen((i) => (i + dir + n) % n);

  return (
    <section id="gallery" aria-labelledby="gallery-heading">
      <h2 id="gallery-heading" className="mb-3 text-2xl font-semibold tracking-tight">Gallery</h2>
      <hr className="mb-5 border-neutral-200" />
      <div className="isolate flex flex-wrap items-center justify-center gap-y-4 rounded-2xl bg-neutral-100 px-5 py-12 sm:py-16">
        {journey.map((j, i) => (
          <button
            key={j.image}
            type="button"
            onClick={(event) => {
              opener.current = event.currentTarget;
              setOpen(i);
            }}
            aria-label={`Enlarge photo ${i + 1}: ${j.alt}`}
            style={{ '--r': `${tilt[i % tilt.length]}deg`, '--y': `${drop[i % drop.length]}px` } as CSSProperties}
            className="relative -mx-1.5 w-[43%] max-w-52 sm:w-[30%] xl:w-[19%] cursor-zoom-in rounded bg-white p-1.5 pb-[18px] shadow-[0_4px_12px_rgba(0,0,0,0.14)] transition duration-200 [transform:rotate(var(--r))_translateY(var(--y))] hover:z-10 hover:shadow-[0_14px_30px_rgba(0,0,0,0.22)] hover:[transform:rotate(0deg)_scale(1.14)] focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-accent focus-visible:[transform:rotate(0deg)_scale(1.14)] motion-reduce:transition-none"
          >
            <img src={j.image} alt="" loading="lazy" className="block aspect-[5/6] w-full rounded-[2px] object-cover" />
          </button>
        ))}
      </div>
      {open >= 0 && <Lightbox index={open} onClose={close} onStep={step} />}
    </section>
  );
}
