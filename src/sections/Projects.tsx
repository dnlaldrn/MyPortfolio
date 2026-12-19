import { useState } from 'react';
import Section, { ArrowRight, expandButton, ExpandIcon, sectionLink } from '../components/Section';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data';

export default function Projects() {
  const [expanded, setExpanded] = useState(false);
  const visibleProjects = expanded ? projects : projects.slice(0, 2);
  const remaining = projects.length - visibleProjects.length;

  return (
    <Section
      id="projects"
      title="Projects"
      delay={240}
      aside={
        <a href="/projects" className={sectionLink}>
          View all projects <ArrowRight />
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
