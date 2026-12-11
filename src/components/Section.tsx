import type { ReactNode } from 'react';

// Shared card look for projects, socials and the contact form.
export const card =
  'block rounded-2xl border border-stone-200 bg-white transition hover:-translate-y-0.5 hover:border-stone-400 motion-reduce:transition-none motion-reduce:hover:translate-y-0';

export const tag = 'rounded-full bg-stone-100 px-2 py-0.5 text-xs font-semibold text-stone-700';

export const sectionLabel = 'text-[13px] font-semibold tracking-[0.08em] text-stone-600 uppercase';

type Props = {
  id?: string;
  title?: string;
  count?: number;
  aside?: ReactNode;
  delay: number;
  children: ReactNode;
};

export default function Section({ id, title, count, aside, delay, children }: Props) {
  return (
    <section id={id} className="fade-in scroll-mt-28 lg:scroll-mt-8" style={{ animationDelay: `${delay}ms` }}>
      {title && (
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 className={sectionLabel}>
            {title}
            {count !== undefined && <span className="ml-2 text-stone-500">{String(count).padStart(2, '0')}</span>}
          </h2>
          {aside}
        </div>
      )}
      {children}
    </section>
  );
}
