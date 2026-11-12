import Section from '../components/Section';
import { journey } from '../data';

export default function Journey() {
  return (
    <Section title="Journey" count={journey.length} delay={720}>
      <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2">
        {journey.map((j, i) => (
          <a
            key={j.url}
            href={j.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-40 shrink-0 snap-start"
          >
            <img
              src={j.image}
              alt={`Day ${i + 1}`}
              loading="lazy"
              className="rounded-lg border border-neutral-200"
            />
          </a>
        ))}
      </div>
    </Section>
  );
}
