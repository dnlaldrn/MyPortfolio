import type { ReactNode } from 'react';

// Shared card look for social links, promos, projects and videos.
export const card =
  'block rounded-2xl border border-neutral-200 bg-white transition hover:-translate-y-0.5 hover:border-neutral-400 motion-reduce:transition-none motion-reduce:hover:translate-y-0';

export const tag = 'rounded-full bg-neutral-100 px-2 py-0.5 text-xs font-semibold text-neutral-700';

export const sectionLabel = 'text-xl font-bold tracking-tight text-black sm:text-[22px]';

export const expandButton =
  'inline-flex min-h-11 items-center gap-2 rounded-full bg-neutral-100 px-5 text-sm font-semibold transition-colors hover:bg-neutral-200 active:bg-neutral-300 motion-reduce:transition-none';

export function ArrowUpRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-3.5">
      <path d="M3.5 12.5l9-9m-8 0h8v8" />
    </svg>
  );
}

// For links that stay on this site; ArrowUpRight marks links that open elsewhere.
export function ArrowRight({ className = 'size-3.5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

// The link beside a section title ("View all projects").
export const sectionLink = 'inline-flex items-center gap-1 text-[13px] font-semibold underline-offset-4 hover:underline';

export function ExpandIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-4 in-aria-expanded:rotate-180">
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
}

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
            {count !== undefined && <span className="ml-2 text-neutral-500">{String(count).padStart(2, '0')}</span>}
          </h2>
          {aside}
        </div>
      )}
      {title && <hr className="-mt-2 mb-5 border-neutral-200" />}
      {children}
    </section>
  );
}
