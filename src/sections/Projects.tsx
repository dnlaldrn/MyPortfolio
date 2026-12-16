import { useState } from 'react';
import Section, { ArrowUpRight, expandButton, ExpandIcon } from '../components/Section';
import ProjectCard from '../components/ProjectCard';
import { personalProjects } from '../data';

export default function Projects() {
  const [expanded, setExpanded] = useState(false);
  const visibleProjects = expanded ? personalProjects : personalProjects.slice(0, 2);
  const remaining = personalProjects.length - visibleProjects.length;

  return (
    <Section
      id="projects"
      title="Projects"
      delay={240}
      aside={
        <a href="/projects" className="inline-flex items-center gap-1 text-[13px] font-semibold underline-offset-4 hover:underline">
          View all projects <ArrowUpRight />
        </a>
      }
    >
      <div id="projects-list" className="space-y-3">
        {visibleProjects.map((p) => (
          <ProjectCard key={p.name} project={p} />
        ))}
      </div>
      {(remaining > 0 || expanded) && (
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls="projects-list"
            onClick={() => setExpanded((current) => !current)}
            className={expandButton}
          >
            {expanded ? 'Show less' : `Show ${remaining} more`}
            <ExpandIcon />
          </button>
        </div>
      )}
    </Section>
  );
}
