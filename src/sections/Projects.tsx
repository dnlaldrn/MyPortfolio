import Section, { card } from '../components/Section';
import { personalProjects, type Project } from '../data';

// Tile and badge colors per status tag.
const tones: Record<string, { tile: string; badge: string }> = {
  Live: { tile: 'bg-accent-soft text-accent', badge: 'bg-green-100 text-green-800' },
  Beta: { tile: 'bg-green-50 text-green-700', badge: 'bg-amber-100 text-amber-800' },
};
const fallback = { tile: 'bg-stone-100 text-stone-600', badge: 'bg-stone-100 text-stone-700' };

function ProjectCard({ p }: { p: Project }) {
  const tone = tones[p.tag] ?? fallback;
  const body = (
    <>
      <div className={`grid h-28 place-items-center rounded-t-2xl text-3xl font-bold ${tone.tile}`}>
        {p.mark ?? p.name[0]}
      </div>
      <div className="flex flex-col gap-1.5 p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[15px] font-semibold">{p.name}</h3>
          <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${tone.badge}`}>{p.tag}</span>
        </div>
        <p className="text-[13px] leading-relaxed text-stone-600">{p.description}</p>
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

export default function Projects() {
  return (
    <Section id="projects" title="Projects" delay={240}>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
        {personalProjects.map((p) => (
          <ProjectCard key={p.name} p={p} />
        ))}
      </div>
    </Section>
  );
}
