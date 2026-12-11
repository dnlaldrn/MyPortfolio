import Section from '../components/Section';
import { stack } from '../data';

const tone: Record<string, string> = {
  Frontend: 'bg-accent-soft text-accent-dark',
  Backend: 'bg-stone-100 text-stone-700',
  Tools: 'border border-stone-200 bg-white text-stone-700',
};

export default function Stack() {
  return (
    <Section id="stack" title="Stack" delay={320}>
      <dl className="space-y-3">
        {Object.entries(stack).map(([category, items]) => (
          <div key={category} className="sm:flex sm:items-baseline sm:gap-4">
            <dt className="mb-1.5 text-[13px] text-stone-600 sm:mb-0 sm:w-20 sm:shrink-0">{category}</dt>
            <dd className="flex flex-wrap gap-2">
              {items.map((item) => (
                <span key={item} className={`rounded-lg px-2.5 py-1 text-[13px] ${tone[category] ?? tone.Tools}`}>
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
