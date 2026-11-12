import { test, expect } from 'vitest';
import { buildMailto, yearsSince } from './lib';

const f = {
  firstName: 'Ana',
  lastName: 'Cruz',
  email: 'ana@x.com',
  message: 'Hi & bye? #1\nSeñor',
};

test('buildMailto targets the address with an encoded subject', () => {
  const url = buildMailto('danielaldreenm@gmail.com', f);
  expect(url.startsWith('mailto:danielaldreenm@gmail.com?subject=')).toBe(true);
  expect(new URL(url).searchParams.get('subject')).toBe('Portfolio message from Ana Cruz');
});

test('buildMailto keeps special characters intact in the body', () => {
  const body = new URL(buildMailto('a@b.com', f)).searchParams.get('body');
  expect(body).toBe('Hi & bye? #1\nSeñor\n\nAna Cruz <ana@x.com>');
});

test('buildMailto encodes spaces as %20, never +', () => {
  expect(buildMailto('a@b.com', f)).not.toContain('+');
});

test('yearsSince counts whole calendar years', () => {
  // local-time Date(y, m, d): an ISO string is UTC and shifts year in negative-offset zones
  expect(yearsSince(2024, new Date(2026, 10, 13))).toBe(2);
  expect(yearsSince(2026, new Date(2026, 0, 1))).toBe(0);
});
