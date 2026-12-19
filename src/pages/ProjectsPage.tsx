import { useState } from 'react';
import PortfolioPage from '../components/PortfolioPage';
import ProjectCard from '../components/ProjectCard';
import { projects, type ProjectDetail } from '../data';

const filters: { group: ProjectDetail['group'] | 'all'; label: string; empty: string }[] = [
  { group: 'all', label: 'All', empty: 'No projects yet.' },
  { group: 'personal', label: 'Personal', empty: 'No personal projects yet.' },
  { group: 'hackathon', label: 'Hackathon entry', empty: 'No hackathon entries yet.' },
  { group: 'startup', label: 'Startup', empty: 'No startup projects yet.' },
];

export default function ProjectsPage() {
  const [active, setActive] = useState(filters[0]);
  const shown = projects.filter((p) => active.group === 'all' || p.group === active.group);

  return (
    <PortfolioPage title="All projects" back="/#projects" description="Projects I have created and worked on.">
      <div role="group" aria-label="Filter projects" className="-mt-4 mb-10 flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter.group}
            type="button"
            aria-pressed={filter === active}
            onClick={() => setActive(filter)}
            className="min-h-11 rounded-full border border-neutral-300 bg-white px-[18px] text-sm font-semibold transition-colors hover:border-neutral-500 aria-pressed:border-black aria-pressed:bg-black aria-pressed:text-white motion-reduce:transition-none"
          >
            {filter.label}
          </button>
        ))}
      </div>
      {shown.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2">
          {shown.map((project) => <ProjectCard showcase key={project.slug} project={project} />)}
        </div>
      ) : (
        <p className="rounded-2xl bg-neutral-50 px-6 py-8 text-sm text-neutral-600">{active.empty}</p>
      )}
    </PortfolioPage>
  );
}
