import Section from '../components/Section';
import { achievements } from '../data';

export default function Achievements() {
  return (
    <Section id="achievements" title="Achievements" delay={640}>
      {achievements.length > 0 ? (
        <ul className="list-disc space-y-1 pl-5 text-sm text-neutral-600">
          {achievements.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-neutral-500">Nothing here yet. Check back soon.</p>
      )}
    </Section>
  );
}
