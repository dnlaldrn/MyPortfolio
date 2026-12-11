import Section from '../components/Section';
import { organizations, personalProjects, profile, startup } from '../data';
import { yearsSince } from '../lib';

const stats = [
  { value: String(personalProjects.length), label: 'Projects' },
  { value: String(organizations.length), label: 'Organizations' },
  { value: `${yearsSince(profile.startedCoding)}+ yrs`, label: 'Coding' },
];

function StartupCard() {
  const body = (
    <>
      <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-accent text-lg font-bold tracking-wide text-white">
        {startup.initials}
      </div>
      <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-amber-200 uppercase">
          <svg className="size-[13px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 17v5" />
            <path d="M9 10.8V4h6v6.8l3 3.2v2H6v-2z" />
          </svg>
          Pinned · Startup
        </span>
        <h2 className="text-2xl font-bold tracking-tight text-white">{startup.name}</h2>
        <p className="text-[15px] leading-relaxed text-stone-300">{startup.description}</p>
        <p className="text-[13px] text-stone-400">
          {startup.role} · {startup.since} – Present
        </p>
      </div>
      {startup.url && (
        <span className="inline-flex items-center gap-1.5 self-center text-sm font-semibold text-white">
          Visit
          <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17 17 7" />
            <path d="M7 7h10v10" />
          </svg>
        </span>
      )}
    </>
  );

  const cls = 'flex flex-wrap items-start gap-5 rounded-2xl border border-stone-900 bg-stone-900 p-6';
  return startup.url ? (
    <a
      href={startup.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${cls} transition hover:-translate-y-0.5 hover:border-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
    >
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export default function Stats() {
  return (
    <Section id="startup" delay={80}>
      <div className="-mt-6 flex flex-col gap-4">
        <div className="grid grid-cols-3 divide-x divide-stone-200 rounded-2xl border border-stone-200 bg-white">
          {stats.map((s) => (
            <div key={s.label} className="px-4 py-4 sm:px-5">
              <p className="text-xl font-bold sm:text-[26px]">{s.value}</p>
              <p className="text-xs text-stone-600 sm:text-[13px]">{s.label}</p>
            </div>
          ))}
        </div>
        <StartupCard />
      </div>
    </Section>
  );
}
