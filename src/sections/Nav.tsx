import { profile } from '../data';

const links = [
  ['Startup', 'startup'],
  ['Experience', 'experience'],
  ['Projects', 'projects'],
  ['Stack', 'stack'],
  ['Contributions', 'contributions'],
  ['Socials', 'socials'],
  ['Gallery', 'gallery'],
  ['Contact', 'contact'],
] as const;

const iconButton =
  'hidden size-11 shrink-0 place-items-center rounded-xl border border-stone-200 bg-white text-stone-700 transition hover:border-stone-400 hover:text-stone-900 lg:grid';

function PanelIcon({ open }: { open: boolean }) {
  return (
    <svg className="size-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M9 3v18" />
      <path d={open ? 'm16 15-3-3 3-3' : 'm14 9 3 3-3 3'} />
    </svg>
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
          <a href="#top" className="flex flex-col gap-1">
            <span className="text-[17px] leading-snug font-bold">{profile.name}</span>
          </a>
          <button type="button" onClick={onToggle} aria-label="Hide sidebar" title="Hide sidebar" aria-expanded={true} className={iconButton}>
            <PanelIcon open />
          </button>
        </div>
        <nav aria-label="Main" className="flex flex-col gap-3.5 text-sm">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} className="text-stone-600 hover:text-stone-900">
              {label}
            </a>
          ))}
        </nav>
      </aside>
    </>
  );
}

function MobileBar() {
  return (
    <header className="sticky top-0 z-20 border-b border-stone-200 bg-stone-50/90 backdrop-blur lg:hidden">
      <div className="flex flex-col gap-2 px-4 pt-3">
        <a href="#top" className="font-semibold">
          {profile.name}
        </a>
        <nav
          aria-label="Main"
          className="-mx-4 flex gap-5 overflow-x-auto px-4 pb-3 text-sm whitespace-nowrap text-stone-600 [scrollbar-width:none]"
        >
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} className="hover:text-stone-900">
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
