import { profile, socials } from '../data';

export default function Footer() {
  return (
    <footer className="mt-8 border-t border-neutral-200 py-8 text-center text-sm text-neutral-500">
      <div className="mb-4 flex justify-center gap-5">
        {socials.map((s) => (
          <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name}>
            <img src={s.icon} alt="" className="size-5 opacity-70 hover:opacity-100" />
          </a>
        ))}
        <a href={`mailto:${profile.email}`} aria-label="Email">
          <img src="/images/mail.png" alt="" className="size-5 opacity-70 hover:opacity-100" />
        </a>
      </div>
      © 2026 Daniel Manjares
    </footer>
  );
}
