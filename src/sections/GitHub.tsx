import Section from '../components/Section';
import { github } from '../data';

export default function GitHub() {
  return (
    <Section title="GitHub" delay={800}>
      <a
        href={github.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm underline underline-offset-4 hover:text-neutral-500"
      >
        {github.contributions.toLocaleString()} contributions in the last year
      </a>
    </Section>
  );
}
