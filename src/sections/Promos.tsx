import Section, { card, tag } from '../components/Section';
import { promos } from '../data';

export default function Promos() {
  return (
    <Section delay={240}>
      <div className="grid gap-4 sm:grid-cols-2">
        {promos.map((p) => (
          <div key={p.title} className={`${card} p-5`}>
            <span className={tag}>{p.badge}</span>
            <h3 className="mt-3 font-semibold">{p.title}</h3>
            <p className="mt-1 text-sm text-neutral-600">{p.text}</p>
            {p.href && (
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-medium underline underline-offset-4"
              >
                {p.cta} →
              </a>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
