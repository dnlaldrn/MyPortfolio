import type { CSSProperties } from 'react';
import type { Palette } from '../data';

type Color = keyof Palette;

// A rounded bar of the skeleton screen; sizes are % of its box, so the drawing scales.
function Bar({ h, w, c, r = 4, style }: { h: string; w: string; c: Color; r?: number; style?: CSSProperties }) {
  return <span style={{ height: h, width: w, borderRadius: r, background: `var(--${c})`, flexShrink: 0, ...style }} />;
}

const fill = 'absolute inset-0 flex';

function Home() {
  return (
    <div className={`${fill} flex-col gap-[5%] p-[4%]`}>
      <div className="flex flex-[0_0_56%] gap-[4%]">
        <div className="flex flex-1 flex-col justify-center gap-[7%]">
          <Bar h="13%" w="88%" c="ink" />
          <Bar h="13%" w="62%" c="ink" />
          <Bar h="6%" w="92%" c="muted" r={3} />
          <Bar h="6%" w="74%" c="muted" r={3} />
          <Bar h="15%" w="36%" c="accent" r={999} />
        </div>
        <div className="relative flex-1 overflow-hidden rounded-lg bg-(--soft)">
          <span className="absolute top-[18%] right-[12%] aspect-square w-[42%] rounded-full bg-(--accent) opacity-30" />
          <span className="absolute bottom-[14%] left-[10%] h-[16%] w-1/2 rounded-md bg-(--bg)" />
        </div>
      </div>
      <div className="flex flex-1 gap-[3%]">
        {[1, 2, 3].map((n) => <div key={n} className="flex-1 rounded-lg bg-(--soft)" />)}
      </div>
    </div>
  );
}

function List() {
  return (
    <div className={fill}>
      <div className="flex flex-[0_0_22%] flex-col gap-[7%] bg-(--soft) px-[3%] py-[5%]">
        <Bar h="6%" w="70%" c="accent" r={3} />
        {['82%', '64%', '76%', '58%'].map((w) => <Bar key={w} h="4%" w={w} c="muted" r={3} />)}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-[5%] p-[4%]">
        <Bar h="7%" w="42%" c="ink" />
        <div className="grid min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-[6%]">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="flex flex-col overflow-hidden rounded-md border border-(--muted)">
              <div className="flex-[0_0_56%] bg-(--soft)" />
              <div className="flex flex-1 flex-col gap-[10%] p-[8%]">
                <Bar h="20%" w="82%" c="ink" r={2} style={{ opacity: 0.7 }} />
                <Bar h="16%" w="56%" c="muted" r={2} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Detail() {
  return (
    <div className={`${fill} gap-[4%] p-[4%]`}>
      <div className="flex min-w-0 flex-[1.6] flex-col gap-[5%]">
        <div className="relative flex-[0_0_54%] overflow-hidden rounded-lg bg-(--soft)">
          <span className="absolute -bottom-[24%] left-[8%] aspect-square w-[44%] rounded-full bg-(--accent) opacity-[0.28]" />
        </div>
        <Bar h="8%" w="70%" c="ink" />
        {['96%', '90%', '62%'].map((w) => <Bar key={w} h="4%" w={w} c="muted" r={3} />)}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-[8%] rounded-lg border border-(--muted) p-[6%]">
        <Bar h="8%" w="62%" c="ink" />
        {['92%', '84%', '70%'].map((w) => <Bar key={w} h="5%" w={w} c="muted" r={3} />)}
        <Bar h="14%" w="100%" c="accent" r={999} style={{ marginTop: 'auto' }} />
      </div>
    </div>
  );
}

const screens = { home: Home, list: List, detail: Detail };

// shortcut: drawn placeholder screens, not real screenshots; swap for <img> once screenshots exist.
export default function PreviewMock({ variant, palette, label, className = '' }: { variant: keyof typeof screens; palette: Palette; label: string; className?: string }) {
  const Screen = screens[variant];
  const vars = Object.fromEntries(Object.entries(palette).map(([key, value]) => [`--${key}`, value])) as CSSProperties;

  return (
    <div role="img" aria-label={label} style={vars} className={`flex aspect-[16/10] flex-col overflow-hidden rounded-xl border border-neutral-200 bg-(--bg) ${className}`}>
      <div className="flex flex-[0_0_7%] items-center gap-[1.2%] border-b border-neutral-200 bg-neutral-100 px-[2.4%]">
        {[1, 2, 3].map((n) => <span key={n} className="aspect-square w-[1.4%] rounded-full bg-neutral-300" />)}
        <span className="ml-[2%] h-[45%] w-[36%] rounded-full bg-white" />
      </div>
      <div className="relative min-h-0 flex-1">
        <Screen />
      </div>
    </div>
  );
}
