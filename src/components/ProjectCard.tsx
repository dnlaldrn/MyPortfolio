import { ArrowUpRight, card } from './Section';
import { techLogos, type ProjectDetail } from '../data';

const badgeStyles: Record<string, string> = {
  Live: 'bg-black text-white',
  Beta: 'bg-neutral-200 text-black',
};

export function badgeClass(tag: string) {
  return `rounded-full px-2.5 py-1 text-xs font-semibold ${badgeStyles[tag] ?? 'bg-neutral-100 text-neutral-600'}`;
}

export function ProjectLogo({ project, className }: { project: ProjectDetail; className: string }) {
  return (
    <img src={project.logo} alt="" width={64} height={64} className={`shrink-0 bg-neutral-100 object-contain ${className}`} />
  );
}

// Image zooms slightly inside its frame when the card is hovered.
export const mediaZoom = 'motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.03]';

export default function ProjectCard({ project, showcase = false }: { project: ProjectDetail; showcase?: boolean }) {
  // Showcase cards open the project's own page; list rows link to the live site.
  if (!showcase) {
    return (
      <a href={project.url} target="_blank" rel="noopener noreferrer" className={`${card} flex items-center gap-4 p-4 sm:gap-5 sm:p-5`}>
        <ProjectLogo project={project} className="size-14 rounded-xl sm:size-16" />
        <div className="flex min-w-0 flex-1 flex-col gap-1.5 [overflow-wrap:anywhere]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="inline-flex items-center gap-1.5 font-semibold tracking-tight">
              {project.name} <ArrowUpRight />
            </h3>
            <span className={badgeClass(project.tag)}>{project.tag}</span>
          </div>
          <p className="text-sm leading-relaxed text-neutral-600">{project.description}</p>
        </div>
      </a>
    );
  }

  return (
    <a href={`/projects/${project.slug}`} className={`${card} group flex flex-col overflow-hidden`}>
      <div className="overflow-hidden border-b border-neutral-200 bg-neutral-100">
        <img src={project.previews[0].src} alt="" width={1440} height={900} loading="lazy" className={`aspect-[16/10] w-full object-cover object-top ${mediaZoom}`} />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 [overflow-wrap:anywhere]">
            <h3 className="text-xl font-semibold tracking-tight">{project.name}</h3>
            <p className="mt-0.5 text-[13px] text-neutral-500">{project.category}</p>
          </div>
          <span className={`shrink-0 ${badgeClass(project.tag)}`}>{project.tag}</span>
        </div>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-neutral-600">{project.description}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          {project.stack.filter((tech) => techLogos[tech]).map((tech) => (
            <span key={tech} title={tech} className="grid size-8 place-items-center rounded-lg border border-neutral-200 bg-white">
              <img src={techLogos[tech]} alt={tech} className="size-[18px]" />
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}
