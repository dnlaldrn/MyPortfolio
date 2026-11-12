import type { ReactNode } from 'react';

// Shared card look for promos, projects and certifications.
export const card =
  'block rounded-xl border border-neutral-200 bg-white transition hover:-translate-y-0.5 hover:border-neutral-400';

export const tag = 'rounded-full bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-600';

type Props = { id?: string; title?: string; count?: number; delay: number; children: ReactNode };

export default function Section({ id, title, count, delay, children }: Props) {
  return (
    <section id={id} className="fade-in scroll-mt-20 py-8" style={{ animationDelay: `${delay}ms` }}>
      {title && (
        <div className="mb-4 flex items-center gap-2">
          <h2 className="text-sm font-semibold">{title}</h2>
          {count !== undefined && (
            <span className="rounded-md bg-neutral-100 px-1.5 py-0.5 text-xs font-medium text-neutral-600">
              {String(count).padStart(2, '0')}
            </span>
          )}
        </div>
      )}
      {children}
    </section>
  );
}
