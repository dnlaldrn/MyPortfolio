import { useState, type FormEvent } from 'react';
import Section from '../components/Section';
import { profile } from '../data';
import { buildMailto, type ContactFields } from '../lib';

const input =
  'mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm outline-hidden focus:border-neutral-900';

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
    <Section id="contact" title="Contact" delay={880}>
      <form onSubmit={onSubmit} className="space-y-4 text-sm">
        <div className="grid gap-4 sm:grid-cols-2">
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
          <textarea id="message" rows={5} required value={fields.message} onChange={set('message')} className={input} />
        </label>
        <button
          type="submit"
          className="rounded-lg bg-neutral-900 px-4 py-2 font-medium text-white transition hover:-translate-y-0.5"
        >
          Send
        </button>
        <p className="text-neutral-500">
          Opens your email app with this message filled in. No email app? Write to{' '}
          <span className="font-medium text-neutral-900 select-all">{profile.email}</span>.
        </p>
      </form>
    </Section>
  );
}
