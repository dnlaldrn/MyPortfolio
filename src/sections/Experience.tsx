import { useState } from 'react';
import Section from '../components/Section';
import { experience, organizations, type Job } from '../data';

const SHOWN = 2;

function JobItem({ job, first }: { job: Job; first: boolean }) {
  const [open, setOpen] = useState(false);
  const hidden = job.bullets.length - SHOWN;
  const bullets = open ? job.bullets : job.bullets.slice(0, SHOWN);

  return (
    <li className="relative pb-6 pl-6 last:pb-1">
      <span
        aria-hidden="true"
        className={`absolute top-1.5 -left-[7px] size-3 rounded-full border-2 border-stone-50 ${first ? 'bg-accent' : 'bg-stone-400'}`}
      />
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <p className="font-semibold">
          {job.role} <span className="font-normal text-stone-600">· {job.org}</span>
        </p>
        <p className="text-[13px] text-stone-600">{job.period}</p>
      </div>
      <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-stone-700">
        {bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      {hidden > 0 && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="mt-1 pl-5 text-sm font-medium text-stone-600 hover:text-stone-900"
        >
          {open ? 'Show less' : `+${hidden} more`}
        </button>
      )}
    </li>
  );
}

export default function Experience() {
  return (
    <Section id="experience" title="Experience" delay={160}>
      <ul className="ml-1.5 border-l-2 border-stone-200">
        {experience.map((job, i) => (
          <JobItem key={job.role} job={job} first={i === 0} />
        ))}
      </ul>
      <h3 className="mt-8 text-sm font-semibold">Organizations</h3>
      <ul className="mt-2.5 flex flex-wrap gap-2">
        {organizations.map((o) => (
          <li key={o} className="rounded-full border border-stone-200 bg-white px-3 py-1.5 text-[13px] text-stone-700">
            {o}
          </li>
        ))}
      </ul>
    </Section>
  );
}
