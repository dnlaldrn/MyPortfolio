import type { ReactNode } from 'react';
import { BackLink } from '../components/PortfolioPage';
import { badgeClass, ProjectLogo } from '../components/ProjectCard';
import { ArrowUpRight, sectionLabel } from '../components/Section';
import { techLogos, type ProjectDetail } from '../data';

export default function ProjectPage({ project }: { project: ProjectDetail }) {
  const rows: [string, ReactNode][] = [
    ['Target audience', project.audience],
    ['Pricing', project.pricing],
    [
      'Website',
      <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold underline underline-offset-4 [overflow-wrap:anywhere]">
        {new URL(project.url).hostname} <ArrowUpRight />
      </a>,
    ],
    [
      'Tech stack',
      <span className="flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span key={tech} className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5 text-[13px]">
            {techLogos[tech] && <img src={techLogos[tech]} alt="" className="size-4" />}
            {tech}
          </span>
        ))}
      </span>,
    ],
  ];

  return (
    <main className="portfolio-frame">
      <header className="mb-8">
        <BackLink href="/projects">Back to all projects</BackLink>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <ProjectLogo project={project} className="size-20 rounded-2xl" />
          <div className="flex min-w-0 flex-col gap-2">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-[clamp(1.75rem,2.8vw,2.25rem)] leading-[1.05] font-bold tracking-[-0.04em]">{project.name}</h1>
              <span className={badgeClass(project.tag)}>{project.tag}</span>
            </div>
            <p className="text-sm text-neutral-600">{project.category}</p>
          </div>
        </div>
        <p className="mt-6 max-w-[62ch] text-[17px] leading-relaxed text-neutral-700">{project.description}</p>
      </header>

      <section aria-labelledby="preview-title" className="mb-10">
        <h2 id="preview-title" className={`mb-3 ${sectionLabel}`}>Preview</h2>
        <hr className="mb-5 border-neutral-200" />
        <div className="grid gap-4 sm:grid-cols-2">
          {project.previews.map(({ src, alt }, index) => (
            <a
              key={src}
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open full-size screenshot of ${alt}`}
              className="cursor-zoom-in overflow-hidden rounded-xl border border-neutral-200 first:col-span-full"
            >
              <img src={src} alt={alt} width={1440} height={900} loading={index ? 'lazy' : 'eager'} className="w-full" />
            </a>
          ))}
        </div>
      </section>

      <dl className="border-b border-neutral-200">
        {rows.map(([label, value]) => (
          <div key={label} className="grid gap-x-6 gap-y-1 border-t border-neutral-200 py-4 sm:grid-cols-[10rem_minmax(0,1fr)]">
            <dt className="text-sm text-neutral-600">{label}</dt>
            <dd className="text-[15px] leading-relaxed text-neutral-900">{value}</dd>
          </div>
        ))}
      </dl>

      {project.url && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex h-11 items-center gap-2 rounded-xl bg-neutral-900 px-[18px] text-sm font-semibold text-white transition hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
        >
          Visit site <ArrowUpRight />
        </a>
      )}
    </main>
  );
}
