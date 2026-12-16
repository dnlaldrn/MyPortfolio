import { ArrowUpRight } from './Section';
import { techLogos, type Project } from '../data';

const badgeStyles: Record<string, string> = {
  Live: 'bg-black text-white',
  Beta: 'bg-neutral-200 text-black',
};

export function badgeClass(tag: string) {
  return `rounded-full px-2.5 py-1 text-xs font-semibold ${badgeStyles[tag] ?? 'bg-neutral-100 text-neutral-600'}`;
}

// Logo image, or the project's mark on a dark tile when it has no logo yet.
export function ProjectLogo({ project, className }: { project: Project; className: string }) {
  return (
    <div className={`grid shrink-0 place-items-center overflow-hidden font-bold ${project.logo ? 'bg-neutral-100' : 'bg-neutral-800 text-white'} ${className}`}>
      {project.logo ? (
        <img src={project.logo} alt="" width={64} height={64} className="size-full object-contain" />
      ) : (
        project.mark ?? project.name[0]
      )}
    </div>
  );
}

const projectRow = 'block rounded-2xl bg-neutral-50';

export default function ProjectCard({ project, showcase = false }: { project: Project; showcase?: boolean }) {
  // Showcase cards open the project's own page; list rows link to the live site.
  const page = showcase && project.slug ? `/projects/${project.slug}` : undefined;
  const href = page ?? project.url;

  const content = (
    <div className={showcase ? "relative p-6 sm:p-7" : "flex items-center gap-4 p-4 sm:gap-5 sm:p-5"}>
      <ProjectLogo project={project} className={`rounded-xl text-lg ${showcase ? "mb-7 size-20 sm:mb-12 sm:size-24" : "size-14 sm:size-16"}`} />
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 [overflow-wrap:anywhere]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className={`inline-flex items-center gap-1.5 font-semibold tracking-tight ${showcase ? "text-2xl" : ""}`}>
            {project.name}
            {!page && project.url && <ArrowUpRight />}
          </h3>
          <span className={`${showcase ? "absolute top-6 right-6" : ""} ${badgeClass(project.tag)}`}>{project.tag}</span>
        </div>
        <p className="text-sm leading-relaxed text-neutral-600">{project.description}</p>
        {showcase && project.stack && (
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span key={tech} title={tech} className="grid size-8 place-items-center rounded-lg border border-neutral-200 bg-white">
                <img src={techLogos[tech]} alt={tech} className="size-[18px]" />
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return href ? (
    <a
      href={href}
      {...(!page && { target: '_blank', rel: 'noopener noreferrer' })}
      className={`${projectRow} transition-colors hover:bg-neutral-100 motion-reduce:transition-none`}
    >
      {content}
    </a>
  ) : (
    <div className={projectRow}>{content}</div>
  );
}
