import { test, expect } from 'vitest';
import { buildMailto, toWeeks, yearsSince } from './lib';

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

test('toWeeks pads the first week so each column starts on Sunday', () => {
  // 2026-11-11 is a Wednesday: three blanks, then Wed..Sat, then a new week on Sunday.
  const days = ['11', '12', '13', '14', '15'].map((d) => ({ date: `2026-11-${d}`, count: 1, level: 1 }));
  const { weeks } = toWeeks(days);
  expect(weeks[0].slice(0, 3)).toEqual([null, null, null]);
  expect(weeks[0][3]?.date).toBe('2026-11-11');
  expect(weeks[1][0]?.date).toBe('2026-11-15');
});

test('toWeeks labels the column holding the 1st of a month', () => {
  const days = ['2026-11-29', '2026-11-30', '2026-12-01'].map((date) => ({ date, count: 0, level: 0 }));
  expect(toWeeks(days).months).toEqual([{ col: 0, label: 'Dec' }]);
});
