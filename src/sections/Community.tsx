import Section from '../components/Section';
import { socials } from '../data';

export default function Community() {
  return (
    <Section title="Community" delay={160}>
      <div className="flex flex-wrap gap-x-8 gap-y-3">
        {socials.map((s) => (
          <a
            key={s.name}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm hover:text-neutral-500"
          >
            <img src={s.icon} alt="" className="size-6" />
            <span className="font-semibold">{s.followers}</span>
            <span className="text-neutral-500">on {s.name}</span>
          </a>
        ))}
      </div>
    </Section>
  );
}
