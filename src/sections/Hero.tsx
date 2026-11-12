import { useState } from 'react';
import Section from '../components/Section';
import { profile } from '../data';

const button =
  'inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5';

export default function Hero() {
  const [hover, setHover] = useState(false);

  return (
    <Section id="top" delay={0}>
      <div className="flex items-center gap-5">
        <img
          src={hover ? profile.avatarHover : profile.avatar}
          alt={profile.name}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          className="size-24 shrink-0 rounded-xl object-cover"
        />
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{profile.name}</h1>
          <p className="mt-1 text-neutral-700">{profile.title}</p>
          <p className="mt-1 flex items-center gap-1 text-sm text-neutral-500">
            <img src="/images/location.svg" alt="" className="size-4" />
            {profile.location}
          </p>
        </div>
      </div>

      <p className="mt-6 leading-relaxed text-neutral-600">{profile.bio}</p>

      <div className="mt-6 flex flex-wrap gap-3">
        <a href={profile.resume} download className={`${button} bg-neutral-900 text-white`}>
          {/* invert: the icon is drawn black, the button is black */}
          <img src="/images/dlbuttonicon.svg" alt="" className="size-4 invert" />
          Download CV
        </a>
        <a
          href={profile.gmailCompose}
          target="_blank"
          rel="noopener noreferrer"
          className={`${button} border border-neutral-200 bg-white hover:border-neutral-400`}
        >
          <img src="/images/mail.svg" alt="" className="size-4" />
          Send Email
        </a>
      </div>
    </Section>
  );
}
