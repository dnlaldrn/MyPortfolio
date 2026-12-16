import PortfolioPage from '../components/PortfolioPage';
import { stack } from '../data';

const details: Record<string, string> = {
  HTML: 'Markup for structuring accessible web pages and content.',
  CSS: 'Styles layouts, responsive behavior, and visual details.',
  JavaScript: 'Adds interactive behavior and application logic to web experiences.',
  React: 'Builds interfaces from reusable components and state.',
  TypeScript: 'Adds types to JavaScript for clearer, more maintainable code.',
  Angular: 'A framework for building structured web applications.',
  'Tailwind CSS': 'Utility classes for building responsive interfaces directly in markup.',
  'Node.js': 'Runs JavaScript outside the browser for server-side tools and applications.',
  Supabase: 'Backend services and data tools for application development.',
  MySQL: 'A relational database for storing and querying structured data.',
  Git: 'Tracks code changes and supports collaborative development.',
  GitHub: 'Hosts repositories and project collaboration workflows.',
  Prettier: 'Formats code consistently across a project.',
  Vercel: 'Deploys web projects and hosts production sites.',
  Figma: 'Plans and explores interface layouts and designs.',
};

export default function StackAndToolsPage() {
  return (
    <PortfolioPage title="Stack and tools" back="/#stack" description="The technologies and tools I use to build, style, and ship web projects.">
      <div className="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        {Object.entries(stack).map(([category, technologies]) => (
          <section key={category} aria-labelledby={`stack-${category.toLowerCase()}`} className="space-y-5">
            <h2 id={`stack-${category.toLowerCase()}`} className="rounded-xl bg-neutral-100 px-5 py-4 text-xl font-semibold tracking-tight">
              {category}
            </h2>
            <dl className="space-y-5">
              {technologies.map((technology) => (
                <div key={technology} className="grid gap-1 px-2 sm:px-5">
                  <dt className="font-semibold text-neutral-900">{technology}</dt>
                  <dd className="text-sm leading-relaxed text-neutral-600">{details[technology]}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </PortfolioPage>
  );
}
