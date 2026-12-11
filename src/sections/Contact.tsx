import { useState, type FormEvent } from 'react';
import Section from '../components/Section';
import { profile } from '../data';
import { buildMailto, type ContactFields } from '../lib';

const input =
  'mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm font-normal outline-hidden focus:border-accent focus:ring-2 focus:ring-accent/20';

export default function Contact() {
  const [fields, setFields] = useState<ContactFields>({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
  });
  const set = (k: keyof ContactFields) => (e: { target: { value: string } }) =>
    setFields({ ...fields, [k]: e.target.value });

  // Native `required`/`type=email` validation runs before this fires.
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    window.location.href = buildMailto(profile.email, fields);
  };

  return (
    <Section id="contact" title="Contact" delay={640}>
      <p className="-mt-2 mb-5 text-[22px] font-bold tracking-tight">Have a project in mind? Let's talk.</p>
      <form onSubmit={onSubmit} className="space-y-3.5 rounded-2xl border border-stone-200 bg-white p-6 text-sm">
        <div className="grid gap-3.5 sm:grid-cols-2">
          <label htmlFor="firstName" className="block font-medium">
            First name
            <input id="firstName" required value={fields.firstName} onChange={set('firstName')} className={input} />
          </label>
          <label htmlFor="lastName" className="block font-medium">
            Last name
            <input id="lastName" required value={fields.lastName} onChange={set('lastName')} className={input} />
          </label>
        </div>
        <label htmlFor="email" className="block font-medium">
          Email
          <input id="email" type="email" required value={fields.email} onChange={set('email')} className={input} />
        </label>
        <label htmlFor="message" className="block font-medium">
          Message
          <textarea id="message" rows={4} required value={fields.message} onChange={set('message')} className={`${input} resize-y`} />
        </label>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-[13px] text-stone-600">
            Opens your email app. Or write to{' '}
            <span className="font-semibold text-stone-900 select-all">{profile.email}</span>
          </p>
          <button
            type="submit"
            className="h-11 rounded-xl bg-accent px-[22px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-accent-dark motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            Send message
          </button>
        </div>
      </form>
    </Section>
  );
}
