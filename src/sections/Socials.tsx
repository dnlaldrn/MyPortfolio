import Section, { card } from '../components/Section';
import { profile, socials } from '../data';

const links = [
  ...socials.map((s) => ({ name: s.name, handle: s.handle, icon: s.icon, url: s.url, external: true })),
  { name: 'Email', handle: profile.email, icon: '/images/mail.png', url: `mailto:${profile.email}`, external: false },
];

export default function Socials() {
  return (
    <Section id="socials" title="Socials" delay={480}>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-3.5">
        {links.map((l) => (
          <a
            key={l.name}
            href={l.url}
            {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className={`${card} flex flex-col gap-3.5 p-[18px]`}
          >
            <div className="flex items-start justify-between">
              <img src={l.icon} alt="" className="size-10 object-contain" />
              <svg className="size-4 text-stone-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </div>
            <div className="flex min-w-0 flex-col gap-0.5">
              <span className="text-[15px] font-semibold">{l.name}</span>
              <span className="text-[13px] [overflow-wrap:anywhere] text-stone-600">{l.handle}</span>
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
