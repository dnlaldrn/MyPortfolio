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

export type ContributionDay = { date: string; count: number; level: number };

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Lays days out GitHub-style: one column per week, Sunday on top. Leading blanks pad the first
// week. A month label sits on the first column whose week contains that month's 1st.
export function toWeeks(days: ContributionDay[]) {
  if (days.length === 0) return { weeks: [] as (ContributionDay | null)[][], months: [] as { col: number; label: string }[] };
  const [y, m, d] = days[0].date.split('-').map(Number);
  const lead = new Date(y, m - 1, d).getDay();
  const cells: (ContributionDay | null)[] = [...Array(lead).fill(null), ...days];
  const weeks: (ContributionDay | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  const months: { col: number; label: string }[] = [];
  weeks.forEach((week, col) => {
    const first = week.find((day) => day && day.date.endsWith('-01'));
    if (first) months.push({ col, label: MONTHS[Number(first.date.slice(5, 7)) - 1] });
  });
  return { weeks, months };
}
