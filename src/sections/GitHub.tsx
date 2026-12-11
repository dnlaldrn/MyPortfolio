import { useEffect, useState } from 'react';
import Section from '../components/Section';
import { github } from '../data';
import { toWeeks, type ContributionDay } from '../lib';

// Public, CORS-enabled mirror of the GitHub contribution calendar (no token needed).
const API = `https://github-contributions-api.jogruber.de/v4/${github.username}?y=last`;

const shades = ['bg-stone-200/70', 'bg-[#c7d0f7]', 'bg-[#8fa1ee]', 'bg-[#4e68e0]', 'bg-accent-dark'];

type State =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; total: number; days: ContributionDay[] };

export default function GitHub() {
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(API, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: { total: Record<string, number>; contributions: ContributionDay[] }) =>
        setState({ status: 'ready', total: data.total.lastYear ?? 0, days: data.contributions }),
      )
      .catch(() => {
        if (!ctrl.signal.aborted) setState({ status: 'error' });
      });
    return () => ctrl.abort();
  }, []);

  const { weeks, months } = toWeeks(state.status === 'ready' ? state.days : []);
  const placeholderWeeks = Array.from({ length: 53 }, () => Array<null>(7).fill(null));
  const grid = state.status === 'ready' ? weeks : placeholderWeeks;

  return (
    <Section
      id="contributions"
      title="GitHub contributions"
      delay={400}
      aside={
        <a href={github.url} target="_blank" rel="noopener noreferrer" className="text-[13px] font-semibold text-accent hover:text-accent-dark">
          @{github.username} on GitHub ↗
        </a>
      }
    >
      <div className="flex flex-col gap-3.5 rounded-2xl border border-stone-200 bg-white px-6 py-5">
        <p className="text-[15px] text-stone-700" aria-live="polite">
          {state.status === 'ready' && (
            <>
              <span className="font-bold text-stone-900">{state.total.toLocaleString()} contributions</span> in the last year
            </>
          )}
          {state.status === 'loading' && 'Loading contributions…'}
          {state.status === 'error' && "Couldn't load contributions right now. See them on GitHub."}
        </p>
        <div className="overflow-x-auto">
          <div className="w-max">
            <div className="relative mb-1.5 h-4 text-[11px] text-stone-600" aria-hidden="true">
              {months.map((m) => (
                <span key={`${m.col}-${m.label}`} className="absolute" style={{ left: m.col * 13 }}>
                  {m.label}
                </span>
              ))}
            </div>
            <div
              role="img"
              aria-label={state.status === 'ready' ? `${state.total} GitHub contributions in the last year` : 'GitHub contribution graph'}
              className="grid auto-cols-[10px] grid-flow-col grid-rows-[repeat(7,10px)] gap-[3px]"
            >
              {grid.flat().map((day, i) =>
                day ? (
                  <span
                    key={day.date}
                    title={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${day.date}`}
                    className={`rounded-[2px] ${shades[day.level] ?? shades[0]}`}
                  />
                ) : (
                  <span key={`blank-${i}`} className={state.status === 'ready' ? '' : `rounded-[2px] ${shades[0]} animate-pulse motion-reduce:animate-none`} />
                ),
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end gap-1 text-[11px] text-stone-600" aria-hidden="true">
          <span className="mr-1">Less</span>
          {shades.map((s) => (
            <span key={s} className={`size-2.5 rounded-[2px] ${s}`} />
          ))}
          <span className="ml-1">More</span>
        </div>
      </div>
    </Section>
  );
}
