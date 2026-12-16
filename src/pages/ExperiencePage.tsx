import PortfolioPage from '../components/PortfolioPage';
import { experience, organizations } from '../data';

export default function ExperiencePage() {
  return (
    <PortfolioPage title="Experience" back="/#experience" description="A closer look at my work, education, and the projects I have contributed to.">
      <div className="flex flex-col gap-12">
        <ol className="ml-1.5 border-l-2 border-neutral-200">
          {experience.map((job, index) => (
            <li key={`${job.role}-${job.org}`} className="relative pb-10 pl-6 last:pb-1">
              <span aria-hidden="true" className={`absolute top-1.5 -left-[7px] size-3 rounded-full border-2 border-neutral-50 ${index === 0 ? 'bg-accent' : 'bg-neutral-400'}`} />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 className="text-xl font-semibold tracking-tight">
                  {job.role} <span className="mt-1 block text-sm font-medium text-neutral-600">{job.org}</span>
                </h2>
                <p className="pt-1 text-xs font-semibold tabular-nums text-neutral-600">{job.period}</p>
              </div>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-neutral-700">
                {job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            </li>
          ))}
        </ol>

        <section aria-labelledby="organizations-title" className="rounded-2xl bg-neutral-100 p-6 sm:p-8">
          <h2 id="organizations-title" className="text-base font-semibold">Organizations</h2>
          <ul className="mt-6 space-y-5">
            {organizations.map((organization) => (
              <li key={organization} className="text-sm leading-relaxed text-neutral-700">
                {organization}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PortfolioPage>
  );
}
