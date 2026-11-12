export type ContactFields = { firstName: string; lastName: string; email: string; message: string };

export function buildMailto(to: string, f: ContactFields): string {
  const name = `${f.firstName} ${f.lastName}`;
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${f.message}\n\n${name} <${f.email}>`);
  return `mailto:${to}?subject=${subject}&body=${body}`;
}

export function yearsSince(year: number, now: Date = new Date()): number {
  return now.getFullYear() - year;
}
