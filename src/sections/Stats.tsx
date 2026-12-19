import Section, { ArrowUpRight } from '../components/Section';
import { organizations, projects, profile, startup } from '../data';
import { yearsSince } from '../lib';

const stats = [
  { value: String(projects.length), label: 'Projects' },
  { value: String(organizations.length), label: 'Organizations' },
  { value: `${yearsSince(profile.startedCoding)}+ yrs`, label: 'Coding' },
];

function StartupCard() {
  const body = (
    <>
      <div aria-hidden="true" className="grid size-14 shrink-0 place-items-center rounded-xl bg-neutral-800 text-xs font-bold tracking-wide text-white">
        {startup.logo ? (
          <img src={startup.logo} alt="" className="size-14 rounded-xl bg-white object-contain p-1" />
        ) : (
          'LARP'
        )}
      </div>
      <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-2">
        <h2 className="text-2xl font-bold tracking-tight text-white">{startup.name}</h2>
        <p className="text-[15px] leading-relaxed text-neutral-300">{startup.description}</p>
        <p className="text-[13px] text-neutral-400">
          Startup · {startup.role} · {startup.since} – Present
        </p>
      </div>
      {startup.url && (
        <span className="inline-flex items-center gap-1.5 self-center text-sm font-semibold text-white">
          Visit site <ArrowUpRight />
        </span>
      )}
    </>
  );

  const cls = 'flex flex-wrap items-start gap-5 rounded-2xl bg-black p-6';
  return startup.url ? (
    <a
      href={startup.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${cls} transition hover:-translate-y-0.5 hover:bg-neutral-900 motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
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
        <div className="grid grid-cols-3 rounded-2xl bg-neutral-100">
          {stats.map((s) => (
            <div key={s.label} className="px-2.5 py-4 sm:px-5">
              <p className="text-xl font-bold tracking-tight tabular-nums sm:text-[26px]">{s.value}</p>
              <p className="text-xs text-neutral-600 sm:text-[13px]">{s.label}</p>
            </div>
          ))}
        </div>
        <StartupCard />
      </div>
    </Section>
  );
}
