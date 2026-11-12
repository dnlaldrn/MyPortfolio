import Section from '../components/Section';
import { certifications, personalProjects, profile } from '../data';
import { yearsSince } from '../lib';

const stats = [
  { value: String(personalProjects.length), label: 'Projects' },
  { value: String(certifications.length), label: 'Certifications' },
  { value: `${yearsSince(profile.startedCoding)}+ yrs`, label: 'Coding' },
];

export default function Stats() {
  return (
    <Section delay={80}>
      <div className="grid grid-cols-3 divide-x divide-neutral-200 rounded-xl border border-neutral-200">
        {stats.map((s) => (
          <div key={s.label} className="px-4 py-4">
            <p className="text-xl font-bold sm:text-2xl">{s.value}</p>
            <p className="text-xs text-neutral-500 sm:text-sm">{s.label}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
