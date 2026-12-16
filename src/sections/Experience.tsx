import Section, { ArrowUpRight } from '../components/Section';
import { experience } from '../data';

export default function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      delay={160}
      aside={
        <a href="/experience" className="inline-flex items-center gap-1 text-[13px] font-semibold text-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
          Full experience <ArrowUpRight />
        </a>
      }
    >
      <div role="table" aria-label="Experience summary" className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(4.5rem,0.85fr)] overflow-hidden rounded-xl sm:grid-cols-[1fr_1.2fr_8rem]">
        <div role="row" className="col-span-full grid grid-cols-subgrid gap-3 bg-neutral-100 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-neutral-600 sm:gap-5 sm:px-5">
          <span role="columnheader">Role</span>
          <span role="columnheader">Company</span>
          <span role="columnheader" className="text-right">Year</span>
        </div>
        {experience.map((job) => (
          <div role="row" key={job.role} className="col-span-full grid grid-cols-subgrid items-start gap-3 px-4 py-4 text-[13px] odd:bg-neutral-50 sm:gap-5 sm:px-5">
            <span role="cell" className="font-semibold text-neutral-900">{job.role}</span>
            <span role="cell" className="text-neutral-700 [overflow-wrap:anywhere]">{job.org}</span>
            <span role="cell" className="text-right tabular-nums text-neutral-600">{job.period}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
