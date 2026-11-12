import { test, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import Contact from './Contact';

test('contact section shows the email address as text for visitors without a mail app', () => {
  expect(renderToStaticMarkup(<Contact />)).toContain('danielaldreenm@gmail.com');
});
