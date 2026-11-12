import { useState } from 'react';
import Section from '../components/Section';
import { experience, organizations, type Job } from '../data';

const SHOWN = 2;

function JobItem({ job }: { job: Job }) {
  const [open, setOpen] = useState(false);
  const hidden = job.bullets.length - SHOWN;
  const bullets = open ? job.bullets : job.bullets.slice(0, SHOWN);

  return (
    <li>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <p className="font-semibold">
          {job.role} <span className="font-normal text-neutral-500">· {job.org}</span>
        </p>
        <p className="text-sm text-neutral-500">{job.period}</p>
      </div>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-neutral-600">
        {bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      {hidden > 0 && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="mt-1 pl-5 text-sm font-medium text-neutral-500 hover:text-neutral-900"
        >
          {open ? 'Show less' : `+${hidden} more`}
        </button>
      )}
    </li>
  );
}

export default function Experience() {
  return (
    <Section id="experience" title="Experience" delay={320}>
      <ul className="space-y-6">
        {experience.map((job) => (
          <JobItem key={job.role} job={job} />
        ))}
      </ul>
      <h3 className="mt-8 text-sm font-semibold">Organizations</h3>
      <ul className="mt-2 space-y-1 text-sm text-neutral-600">
        {organizations.map((o) => (
          <li key={o}>{o}</li>
        ))}
      </ul>
    </Section>
  );
}
