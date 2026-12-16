import type { ReactNode } from 'react';

type Props = {
  title: string;
  back?: string;
  description?: string;
  children: ReactNode;
};

export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-neutral-600 hover:text-black hover:underline">
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 12H4m7-7-7 7 7 7" />
      </svg>
      {children}
    </a>
  );
}

export default function PortfolioPage({ title, back = '/', description, children }: Props) {
  return (
    <main className="portfolio-frame pb-16">
      <header className="mb-10">
        <BackLink href={back}>Back to portfolio</BackLink>
        <h1 className="mt-6 text-[clamp(2rem,3.2vw,2.5rem)] leading-none font-bold tracking-[-0.04em]">{title}</h1>
        {description && <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-neutral-600">{description}</p>}
        <hr className="mt-8 border-neutral-200" />
      </header>
      {children}
    </main>
  );
}
