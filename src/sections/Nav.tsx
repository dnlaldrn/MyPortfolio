import type { ReactNode } from 'react';
import { profile } from '../data';

// Icon paths from Lucide (ISC license, lucide.dev).
const links = [
  ['Experience', '/experience', <><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /><rect width="20" height="14" x="2" y="6" rx="2" /></>],
  ['Projects', '/projects', <><rect width="7" height="7" x="3" y="3" rx="1" /><rect width="7" height="7" x="14" y="3" rx="1" /><rect width="7" height="7" x="14" y="14" rx="1" /><rect width="7" height="7" x="3" y="14" rx="1" /></>],
  ['Sample Edits', '/videos', <><path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z" /><path d="m6.2 5.3 3.1 3.9" /><path d="m12.4 3.4 3.1 4" /><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" /></>],
  ['Stack and Tools', '/stackandtools', <><path d="m18 16 4-4-4-4" /><path d="m6 8-4 4 4 4" /><path d="m14.5 4-5 16" /></>],
  ['Know me more', '/knowmemore', <><circle cx="12" cy="8" r="5" /><path d="M20 21a8 8 0 0 0-16 0" /></>],
] as const;

function Icon({ children, className }: { children: ReactNode; className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>
      {children}
    </svg>
  );
}

function currentPage(href: string) {
  const path = window.location.pathname.replace(/\/$/, '');
  return path === href || path.startsWith(`${href}/`) ? 'page' : undefined;
}

const iconButton =
  'hidden size-11 shrink-0 place-items-center rounded-xl border border-neutral-200 bg-white text-neutral-700 transition hover:border-neutral-400 hover:text-neutral-900 lg:grid';

function PanelIcon({ open }: { open: boolean }) {
  return (
    <Icon className="size-[18px]">
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M9 3v18" />
      <path d={open ? 'm16 15-3-3 3-3' : 'm14 9 3 3-3 3'} />
    </Icon>
  );
}

type Props = { open: boolean; onToggle: () => void };

// Phones: sticky top bar (name, then a scrolling row of links).
// lg and up: sticky left sidebar that can be collapsed to a slim rail.
export default function Nav({ open, onToggle }: Props) {
  if (!open) {
    return (
      <>
        <MobileBar />
        <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[76px] lg:shrink-0 lg:justify-center lg:pt-10">
          <button type="button" onClick={onToggle} aria-label="Show sidebar" title="Show sidebar" aria-expanded={false} className={iconButton}>
            <PanelIcon open={false} />
          </button>
        </aside>
      </>
    );
  }

  return (
    <>
      <MobileBar />
      <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col lg:gap-8 lg:py-10 lg:pr-6 lg:pl-8">
        <div className="flex items-start justify-between gap-3">
          <a href="/" className="flex flex-col gap-1">
            <span className="text-[17px] leading-snug font-bold">{profile.name}</span>
          </a>
          <button type="button" onClick={onToggle} aria-label="Hide sidebar" title="Hide sidebar" aria-expanded={true} className={iconButton}>
            <PanelIcon open />
          </button>
        </div>
        <nav aria-label="Main" className="flex flex-col gap-3.5 text-sm">
          {links.map(([label, href, icon]) => (
            <a key={href} href={href} aria-current={currentPage(href)} className="flex items-center gap-3 rounded-lg py-1.5 text-neutral-600 hover:text-neutral-900 aria-[current=page]:font-bold aria-[current=page]:text-black">
              <Icon className="size-5">{icon}</Icon>
              <span>{label}</span>
            </a>
          ))}
        </nav>
      </aside>
    </>
  );
}

function MobileBar() {
  return (
    <header className="sticky top-0 z-20 border-b border-neutral-200 bg-neutral-50/90 backdrop-blur lg:hidden">
      <div className="flex flex-col gap-2 px-4 pt-3">
        <a href="/" className="font-semibold">
          {profile.name}
        </a>
        <nav
          aria-label="Main"
          className="-mx-4 flex gap-5 overflow-x-auto px-4 pb-3 text-sm whitespace-nowrap text-neutral-600 [scrollbar-width:none]"
        >
          {links.map(([label, href, icon]) => (
            <a key={href} href={href} aria-current={currentPage(href)} className="inline-flex items-center gap-1.5 aria-[current=page]:font-bold aria-[current=page]:text-black hover:text-neutral-900">
              <Icon className="size-4">{icon}</Icon>
              <span>{label}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
