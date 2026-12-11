import { useState } from 'react';
import Section from '../components/Section';
import { profile } from '../data';

const button =
  'inline-flex h-11 items-center gap-2 rounded-xl px-[18px] text-sm font-semibold transition hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0';

export default function Hero() {
  const [hover, setHover] = useState(false);

  return (
    <Section id="top" delay={0}>
      <div className="flex flex-wrap items-center gap-5">
        <img
          src={hover ? profile.avatarHover : profile.avatar}
          alt={profile.name}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          className="size-[104px] shrink-0 rounded-[20px] border border-stone-200 bg-white object-cover"
        />
        <div className="flex min-w-0 flex-col gap-1.5">
          <h1 className="text-3xl leading-tight font-bold tracking-tight sm:text-4xl">{profile.name}</h1>
          <p className="text-[17px] text-stone-700">{profile.title}</p>
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2">
            <p className="flex items-center gap-1.5 text-sm text-stone-600">
              <img src="/images/location.svg" alt="" className="size-3.5" />
              {profile.location}
            </p>
            <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-3 py-1 text-[13px] text-green-800">
              <span className="size-2 rounded-full bg-green-600" aria-hidden="true" />
              Open for freelance work
            </span>
          </div>
        </div>
      </div>

      <p className="mt-6 max-w-[680px] text-base leading-relaxed text-stone-700">{profile.bio}</p>

      <div className="mt-6 flex flex-wrap gap-3">
        <a href={profile.resume} download className={`${button} bg-stone-900 text-white`}>
          {/* invert: the icon is drawn black, the button is black */}
          <img src="/images/dlbuttonicon.svg" alt="" className="size-4 invert" />
          Download CV
        </a>
        <a
          href={profile.gmailCompose}
          target="_blank"
          rel="noopener noreferrer"
          className={`${button} border border-stone-300 bg-white hover:border-stone-400`}
        >
          <img src="/images/mail.svg" alt="" className="size-4" />
          Send email
        </a>
      </div>
    </Section>
  );
}
