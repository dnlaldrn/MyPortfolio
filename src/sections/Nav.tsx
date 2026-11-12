import { profile } from '../data';

const links = ['Experience', 'Projects', 'Stack', 'Contact'];

export default function Nav() {
  return (
    <header className="sticky top-0 z-10 border-b border-neutral-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-4 px-4 text-sm">
        <a href="#top" className="font-semibold">
          {profile.name}
        </a>
        <div className="flex items-center gap-5">
          <div className="hidden gap-5 text-neutral-500 sm:flex">
            {links.map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-neutral-900">
                {l}
              </a>
            ))}
          </div>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium hover:text-neutral-500"
          >
            Resume
          </a>
        </div>
      </nav>
    </header>
  );
}
