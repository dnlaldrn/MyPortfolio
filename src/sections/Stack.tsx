import Section from '../components/Section';
import { stack } from '../data';

export default function Stack() {
  return (
    <Section id="stack" title="Stack" delay={560}>
      <dl className="space-y-3 text-sm">
        {Object.entries(stack).map(([category, items]) => (
          <div key={category} className="sm:flex sm:gap-4">
            <dt className="text-neutral-500 sm:w-28 sm:shrink-0">{category}</dt>
            <dd>{items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
