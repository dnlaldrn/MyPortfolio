import Section, { card } from '../components/Section';
import { certifications } from '../data';

export default function Certifications() {
  return (
    <Section title="Certifications" count={certifications.length} delay={640}>
      <div className="grid gap-4 sm:grid-cols-3">
        {certifications.map((c) => (
          <a
            key={c.name}
            href={c.image}
            target="_blank"
            rel="noopener noreferrer"
            className={`${card} overflow-hidden`}
          >
            <img src={c.image} alt={c.name} className="aspect-[4/3] w-full object-cover" />
            <p className="p-3 text-sm font-medium">{c.name}</p>
          </a>
        ))}
      </div>
    </Section>
  );
}
