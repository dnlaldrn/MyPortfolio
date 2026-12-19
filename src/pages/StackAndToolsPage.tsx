import PortfolioPage from '../components/PortfolioPage';
import { stack } from '../data';

export default function StackAndToolsPage() {
  return (
    <PortfolioPage title="Stack and tools" back="/#stack" description="The technologies and tools I use to build, style, and ship web projects.">
      <dl className="divide-y divide-neutral-200">
        {Object.entries(stack).map(([category, items]) => (
          <div key={category} className="grid gap-x-6 gap-y-3 py-5 first:pt-0 sm:grid-cols-[10rem_minmax(0,1fr)]">
            <dt className="pt-1.5 text-sm text-neutral-600">{category}</dt>
            <dd className="flex flex-wrap gap-2">
              {items.map((item) => (
                <span key={item} className="rounded-lg border border-neutral-200 px-2.5 py-1.5 text-[13px] text-neutral-900">
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </PortfolioPage>
  );
}
