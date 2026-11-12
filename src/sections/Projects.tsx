import Section, { card, tag } from '../components/Section';
import { clientProjects, personalProjects, type Project } from '../data';

function ProjectCard({ p }: { p: Project }) {
  const body = (
    <>
      <div className="grid aspect-video place-items-center rounded-t-xl bg-neutral-100 text-4xl font-bold text-neutral-300">
        {p.name[0]}
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-semibold">{p.name}</h3>
          <span className={tag}>{p.tag}</span>
        </div>
        <p className="mt-1 text-sm text-neutral-600">{p.description}</p>
      </div>
    </>
  );

  return p.url ? (
    <a href={p.url} target="_blank" rel="noopener noreferrer" className={card}>
      {body}
    </a>
  ) : (
    <div className={card}>{body}</div>
  );
}

function Grid({ items }: { items: Project[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((p) => (
        <ProjectCard key={p.name} p={p} />
      ))}
    </div>
  );
}

export default function Projects() {
  return (
    <>
      <Section id="projects" title="Client projects" count={clientProjects.length} delay={400}>
        <Grid items={clientProjects} />
      </Section>
      <Section title="Personal projects" count={personalProjects.length} delay={480}>
        <Grid items={personalProjects} />
      </Section>
    </>
  );
}
