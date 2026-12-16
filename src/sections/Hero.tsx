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
          className="size-[104px] shrink-0 rounded-[20px] border border-neutral-200 bg-white object-cover"
        />
        <div className="flex min-w-0 flex-col gap-1.5">
          <h1 className="text-3xl leading-tight font-bold tracking-tight sm:text-4xl">{profile.name}</h1>
          <p className="text-[17px] text-neutral-700">{profile.title}</p>
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2">
            <p className="flex items-center gap-1.5 text-sm text-neutral-600">
              <img src="/images/location.svg" alt="" className="size-3.5" />
              {profile.location}
            </p>
            <span className="inline-flex items-center gap-2 rounded-full bg-neutral-100 px-3 py-1 text-[13px] text-black">
              <span className="size-2 rounded-full bg-black" aria-hidden="true" />
              Open for freelance work
            </span>
          </div>
        </div>
      </div>

      <p className="mt-6 max-h-[4.9rem] overflow-hidden text-base leading-relaxed text-neutral-700 [mask-image:linear-gradient(to_bottom,#000_55%,transparent_100%)]">
        {profile.bio}
      </p>
      <div className="relative z-10 mt-[-1.5rem] flex max-w-[680px] flex-wrap items-center gap-x-3 gap-y-2 pt-3 before:absolute before:inset-x-[-8px] before:top-[-1.25rem] before:bottom-[-8px] before:-z-10 before:bg-gradient-to-b before:from-transparent before:via-white/95 before:to-white before:content-['']">
        <a href={profile.resume} download className={`${button} bg-neutral-900 text-white`}>
          {/* invert: the icon is drawn black, the button is black */}
          <img src="/images/dlbuttonicon.svg" alt="" className="size-4 invert" />
          Download CV
        </a>
        <a
          href={profile.gmailCompose}
          target="_blank"
          rel="noopener noreferrer"
          className={`${button} border border-neutral-300 bg-white hover:border-neutral-400`}
        >
          <img src="/images/mail.svg" alt="" className="size-4" />
          Send email
        </a>
        <a
          href="/knowmemore"
          className="ml-auto inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Know me more <img src="/images/social-link-logo.svg" alt="" className="size-4" />
        </a>
      </div>
    </Section>
  );
}
