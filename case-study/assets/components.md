# Component Reference — interactive, dependency-free

Adapt these patterns; theme via `--accent` and the tint tokens. Charts are **client components** (`"use client"`), pure SVG + React state — no chart library. Keep them accessible (`aria-label`, keyboard focus where interactive). These are starting points, not files to copy blindly; tailor data shapes per company.

**Critical build rules:**
- **Any snippet using a hook (`useState`, etc.) or an event handler (`onMouseEnter`, `onClick`) MUST start with `"use client";` when in its own file** — that's every chart below plus `Toggle`. Server components (PageHeader, Callout, Pill, ConfidenceFlag, QuoteCard, Cite, CaseForAgainst) must NOT be marked client. Omitting `"use client"` makes interactivity silently fail or the build error.
- Components read the citation manifest via the **stable `@/` alias** — `import sources from "@/data/sources.json"` — never a deep relative path like `../../public/sources.json` (that breaks the moment a component is nested under `src/components/charts/`). Keep the manifest at `src/data/sources.json` and mirror a copy to `public/sources.json` for the checker scripts (see `build-deploy.md`). `resolveJsonModule` is on by Next defaults.
- SVG text labels (PositioningMatrix, FiveForces) can overflow the viewBox for long company names — truncate, abbreviate, or wrap.

## Content primitives (server components)

```tsx
// PageHeader.tsx
export function PageHeader({ emoji, title, subtitle, meta }: {
  emoji?: string; title: string; subtitle?: string; meta?: React.ReactNode;
}) {
  return (
    <header className="mb-8">
      {emoji && <div className="text-4xl mb-3">{emoji}</div>}
      <h1 className="text-4xl font-bold tracking-tight">{title}</h1>
      {subtitle && <p className="mt-3 text-lg text-[var(--foreground-muted)]">{subtitle}</p>}
      {meta && <div className="mt-4 flex flex-wrap gap-2">{meta}</div>}
    </header>
  );
}

// Pill.tsx — tint ∈ gray|blue|green|yellow|red|purple
export function Pill({ tint = "gray", children }: { tint?: string; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium"
      style={{ background: `var(--tint-${tint})`, color: `var(--tint-${tint}-ink)` }}>
      {children}
    </span>
  );
}

// Callout.tsx — answer-first conclusions, warnings, "where this may be wrong"
export function Callout({ tint = "gray", emoji, children }: {
  tint?: string; emoji?: string; children: React.ReactNode;
}) {
  return (
    <div className="my-6 flex gap-3 rounded-lg p-4"
      style={{ background: `var(--tint-${tint})`, color: `var(--tint-${tint}-ink)` }}>
      {emoji && <span className="text-xl leading-none">{emoji}</span>}
      <div className="text-sm leading-relaxed [&_strong]:font-semibold">{children}</div>
    </div>
  );
}

// ConfidenceFlag.tsx
export function ConfidenceFlag({ level }: { level: "High" | "Medium" | "Speculative" }) {
  const tint = level === "High" ? "green" : level === "Medium" ? "yellow" : "red";
  return <Pill tint={tint}>{level} confidence</Pill>;
}
```

## CitationChip — the credibility signature

Links a claim to its `sources.json` entry. Hover shows source title + tier.

```tsx
// Cite.tsx  (server component; manifest imported via the stable @/ alias — NOT a relative climb)
import sources from "@/data/sources.json";
export function Cite({ id }: { id: string }) {
  const s = (sources.sources ?? sources).find((x: any) => x.id === id);
  if (!s) return <sup className="text-[var(--tint-red-ink)]">[?]</sup>;
  return (
    <a href={`/sources#${id}`} title={`${s.sourceTitle} · Tier ${s.tier}`}
       className="align-super text-[0.7em] font-medium text-[var(--accent-ink)] no-underline hover:underline">
      [{id.replace(/\D/g, "")}]
    </a>
  );
}
// Usage:  Notion AI shipped Nov 16, 2022<Cite id="s1" />.
```

## QuoteCard — dated, sourced, bilingual quotes

Shows the English (translated) quote **with the original-language text rendered co-visibly** — never hidden behind a collapsed toggle, because the original is the *verifiable* text and the translation is AI-produced. Honest, checkable translation is a credibility signal (see `native-language-research.md`).

```tsx
export function QuoteCard({ quote, quoteOriginal, lang, author, role, date, sourceUrl }: {
  quote: string; quoteOriginal?: string | null; lang?: string;
  author: string; role?: string; date?: string; sourceUrl?: string;
}) {
  const translated = quoteOriginal && lang && lang !== "en";
  return (
    <figure className="my-6 rounded-lg border border-[var(--divider)] bg-[#fbfbfa] p-5">
      <blockquote className="text-[15px] leading-relaxed">“{quote}”</blockquote>
      {translated && (
        <div className="mt-2 border-l-2 border-[var(--divider)] pl-3 text-[13px] italic text-[var(--foreground-subtle)]">
          <span className="not-italic mr-1 rounded bg-[var(--tint-gray)] px-1.5 py-0.5 text-[10px] uppercase tracking-wide">original · {lang}</span>
          “{quoteOriginal}”
        </div>
      )}
      <figcaption className="mt-3 text-xs text-[var(--foreground-muted)]">
        <span className="font-medium text-[var(--foreground)]">{author}</span>
        {role && <> · {role}</>} {date && <> · {date}</>}
        {translated && <> · <span className="opacity-70">English is a translation from {lang}</span></>}
        {sourceUrl && <> · <a href={sourceUrl} target="_blank" rel="noopener">source</a></>}
      </figcaption>
    </figure>
  );
}
```

## CaseForAgainst — the two-sided balance block (neutrality signature)

Put one in every section so balance is visible at a glance, not buried in prose. Both columns get equal weight and sourced points.

```tsx
type Point = { text: React.ReactNode };
export function CaseForAgainst({ forTitle = "The case for", againstTitle = "The case against", forPoints, againstPoints }: {
  forTitle?: string; againstTitle?: string; forPoints: Point[]; againstPoints: Point[];
}) {
  return (
    <div className="my-6 grid gap-4 md:grid-cols-2">
      <div className="rounded-lg p-4" style={{ background: "var(--tint-green)", color: "var(--tint-green-ink)" }}>
        <h4 className="mb-2 text-sm font-semibold">{forTitle}</h4>
        <ul className="space-y-1.5 text-sm">{forPoints.map((p, i) => <li key={i}>+ {p.text}</li>)}</ul>
      </div>
      <div className="rounded-lg p-4" style={{ background: "var(--tint-red)", color: "var(--tint-red-ink)" }}>
        <h4 className="mb-2 text-sm font-semibold">{againstTitle}</h4>
        <ul className="space-y-1.5 text-sm">{againstPoints.map((p, i) => <li key={i}>− {p.text}</li>)}</ul>
      </div>
    </div>
  );
}
// Keep the two columns roughly symmetric in count and sourcing. Each point should carry a <Cite/>.
```

## Toggle — collapsible deep-dives

```tsx
export function Toggle({ summary, children }: { summary: string; children: React.ReactNode }) {
  return (
    <details className="my-3 group">
      <summary className="cursor-pointer list-none font-medium marker:hidden">
        <span className="inline-block transition-transform group-open:rotate-90">▸</span> {summary}
      </summary>
      <div className="mt-2 pl-5 text-sm text-[var(--foreground-muted)]">{children}</div>
    </details>
  );
}
```

---

# Interactive charts (client components)

## Chart robustness rules (learned from real design audits — apply to ALL charts)
These are the failures a design audit catches; build them in from the start:
- **Clamp tooltips/labels inside bounds.** A tooltip centered on an edge point clips. Clamp its center x to `[pad + boxW/2, W - pad - boxW/2]`, and flip it *below* the point when it would hit the top (`if (y - boxH - 12 < 0) renderBelow`). Give the viewBox top headroom (e.g. `TOP = 60`). Example (TrajectoryChart):
  ```tsx
  const clamp = (v:number,lo:number,hi:number)=>Math.max(lo,Math.min(hi,v));
  const cx = clamp(x(i), P + TW/2, W - P - TW/2);            // keep box on-canvas
  const below = y(d.value) - TH - 12 < 4;                    // flip below near top
  const ty = below ? y(d.value) + 12 : y(d.value) - TH - 12;
  ```
- **SVG text labels:** add `style={{ overflow: "visible" }}` to the `<svg>` OR clamp label x/y so names at the edges/top aren't cut (PositioningMatrix). Truncate/wrap very long labels.
- **Responsive:** absolutely-positioned HTML chart nodes (FiveForces ring) must shrink and pull inward on mobile — `w-24 sm:w-28`, positions pulled toward center, container `overflow-hidden` + padding. Fixed label columns (CompareBars) need `w-20 sm:w-32`.
- **Categorical palette:** color series with `--chart-1..6` (defined in globals), NOT the dark `--tint-*-ink` text tokens (they all read near-black). Reserve `--accent` for the highlighted/own-company series.
- **Degenerate cases:** Donut/pie must skip `value===0` slices and special-case a single 100% slice (render concentric circles, not a zero-length arc).
- **Consistent number formatting** ($, %, units, separators) across every chart.


## TrajectoryChart — revenue/ARR/users over time, hover tooltips

```tsx
"use client";
import { useState } from "react";
type Pt = { label: string; value: number; note?: string };
export function TrajectoryChart({ data, unit = "", title }: { data: Pt[]; unit?: string; title?: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 720, H = 320, P = 48;
  const max = Math.max(...data.map(d => d.value)) * 1.1;
  const x = (i: number) => P + (i * (W - 2 * P)) / (data.length - 1);
  const y = (v: number) => H - P - (v / max) * (H - 2 * P);
  const path = data.map((d, i) => `${i ? "L" : "M"}${x(i)},${y(d.value)}`).join(" ");
  return (
    <figure className="my-6">
      {title && <figcaption className="mb-2 text-sm font-medium">{title}</figcaption>}
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={title}>
        <path d={`${path} L${x(data.length-1)},${H-P} L${x(0)},${H-P} Z`} fill="var(--accent-soft)" />
        <path d={path} fill="none" stroke="var(--accent)" strokeWidth={2.5} />
        {data.map((d, i) => (
          <g key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
            <circle cx={x(i)} cy={y(d.value)} r={hover === i ? 6 : 4} fill="var(--accent)" />
            <text x={x(i)} y={H - P + 18} textAnchor="middle" fontSize="11" fill="var(--foreground-subtle)">{d.label}</text>
            <rect x={x(i)-20} y={P} width={40} height={H-2*P} fill="transparent" />
            {hover === i && (
              <g>
                <rect x={x(i)-55} y={y(d.value)-46} width={110} height={34} rx={6} fill="var(--foreground)" />
                <text x={x(i)} y={y(d.value)-30} textAnchor="middle" fontSize="12" fill="#fff" fontWeight="600">
                  {unit}{d.value.toLocaleString()}
                </text>
                {d.note && <text x={x(i)} y={y(d.value)-17} textAnchor="middle" fontSize="9" fill="#fff" opacity="0.8">{d.note}</text>}
              </g>
            )}
          </g>
        ))}
      </svg>
    </figure>
  );
}
```

## CompareBars — peer benchmarking, grouped/hoverable

```tsx
"use client";
import { useState } from "react";
type Row = { name: string; value: number; highlight?: boolean };
export function CompareBars({ data, unit = "", title }: { data: Row[]; unit?: string; title?: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(...data.map(d => d.value)) * 1.1;
  return (
    <figure className="my-6">
      {title && <figcaption className="mb-3 text-sm font-medium">{title}</figcaption>}
      <div className="space-y-2">
        {data.map((d, i) => (
          <div key={i} className="flex items-center gap-3" onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
            <span className="w-28 shrink-0 text-right text-xs text-[var(--foreground-muted)]">{d.name}</span>
            <div className="relative h-6 flex-1 rounded bg-[var(--tint-gray)]">
              <div className="h-full rounded transition-all"
                style={{ width: `${(d.value / max) * 100}%`,
                  background: d.highlight ? "var(--accent)" : "var(--foreground-subtle)",
                  opacity: hover === null || hover === i ? 1 : 0.5 }} />
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-medium">{unit}{d.value.toLocaleString()}</span>
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}
```

## PositioningMatrix — 2×2 scatter, hover reveals basis

```tsx
"use client";
import { useState } from "react";
type Co = { name: string; x: number; y: number; basis?: string; highlight?: boolean }; // x,y ∈ 0..1
export function PositioningMatrix({ data, xLabel, yLabel }: { data: Co[]; xLabel: [string,string]; yLabel: [string,string] }) {
  const [active, setActive] = useState<Co | null>(null);
  const S = 420, P = 40;
  const px = (v: number) => P + v * (S - 2 * P);
  const py = (v: number) => S - P - v * (S - 2 * P);
  return (
    <figure className="my-6">
      <svg viewBox={`0 0 ${S} ${S}`} className="w-full max-w-[460px]">
        <line x1={S/2} y1={P} x2={S/2} y2={S-P} stroke="var(--divider)" />
        <line x1={P} y1={S/2} x2={S-P} y2={S/2} stroke="var(--divider)" />
        <text x={P} y={S/2-6} fontSize="10" fill="var(--foreground-subtle)">{xLabel[0]}</text>
        <text x={S-P} y={S/2-6} textAnchor="end" fontSize="10" fill="var(--foreground-subtle)">{xLabel[1]}</text>
        <text x={S/2+6} y={S-P} fontSize="10" fill="var(--foreground-subtle)">{yLabel[0]}</text>
        <text x={S/2+6} y={P+10} fontSize="10" fill="var(--foreground-subtle)">{yLabel[1]}</text>
        {data.map((c, i) => (
          <g key={i} onMouseEnter={() => setActive(c)} onMouseLeave={() => setActive(null)} className="cursor-pointer">
            <circle cx={px(c.x)} cy={py(c.y)} r={c.highlight ? 9 : 6}
              fill={c.highlight ? "var(--accent)" : "var(--foreground-subtle)"} />
            <text x={px(c.x)} y={py(c.y)-12} textAnchor="middle" fontSize="11"
              fontWeight={c.highlight ? 700 : 400}>{c.name}</text>
          </g>
        ))}
      </svg>
      {active?.basis && <p className="mt-2 text-xs text-[var(--foreground-muted)]"><strong>{active.name}:</strong> {active.basis}</p>}
    </figure>
  );
}
```

## FiveForces — interactive pressure diagram, click a force for evidence

```tsx
"use client";
import { useState } from "react";
type Force = { key: string; label: string; pressure: "Low"|"Medium"|"High"; evidence: string; sourceUrl?: string };
const tint = (p: string) => p === "High" ? "var(--tint-red)" : p === "Medium" ? "var(--tint-yellow)" : "var(--tint-green)";
export function FiveForces({ forces, industry }: { forces: Force[]; industry: string }) {
  const [sel, setSel] = useState<Force | null>(null);
  const pos = [ {x:50,y:8},{x:88,y:38},{x:74,y:84},{x:26,y:84},{x:12,y:38} ]; // around center
  return (
    <figure className="my-6">
      <div className="relative mx-auto aspect-square max-w-[460px]">
        <button className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)] px-4 py-3 text-center text-sm font-semibold text-white">{industry}</button>
        {forces.slice(0,5).map((f, i) => (
          <button key={f.key} onClick={() => setSel(f)}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-lg border border-[var(--divider)] p-2 text-xs font-medium shadow-sm"
            style={{ left: `${pos[i].x}%`, top: `${pos[i].y}%`, background: tint(f.pressure) }}>
            {f.label}<br/><span className="opacity-70">{f.pressure}</span>
          </button>
        ))}
      </div>
      {sel && (
        <div className="mt-3 rounded-lg p-4 text-sm" style={{ background: tint(sel.pressure) }}>
          <strong>{sel.label} — {sel.pressure} pressure.</strong> {sel.evidence}
          {sel.sourceUrl && <> <a href={sel.sourceUrl} target="_blank" rel="noopener">source</a></>}
        </div>
      )}
    </figure>
  );
}
```

## DonutChart — market share / revenue mix

```tsx
"use client";
import { useState } from "react";
type Slice = { label: string; value: number };
export function DonutChart({ data, title }: { data: Slice[]; title?: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const total = data.reduce((s, d) => s + d.value, 0);
  const colors = ["var(--accent)","var(--tint-blue-ink)","var(--tint-green-ink)","var(--tint-yellow-ink)","var(--tint-purple-ink)","var(--foreground-subtle)"];
  let a = -Math.PI / 2;
  const R = 90, r = 55, C = 110;
  return (
    <figure className="my-6 flex flex-wrap items-center gap-6">
      <svg viewBox="0 0 220 220" className="w-52" role="img" aria-label={title}>
        {data.map((d, i) => {
          const frac = d.value / total, a0 = a, a1 = a + frac * 2 * Math.PI; a = a1;
          const large = a1 - a0 > Math.PI ? 1 : 0;
          const p = (rad: number, ang: number) => [C + rad * Math.cos(ang), C + rad * Math.sin(ang)];
          const [x0,y0]=p(R,a0),[x1,y1]=p(R,a1),[x2,y2]=p(r,a1),[x3,y3]=p(r,a0);
          return <path key={i} onMouseEnter={()=>setHover(i)} onMouseLeave={()=>setHover(null)}
            d={`M${x0},${y0} A${R},${R} 0 ${large} 1 ${x1},${y1} L${x2},${y2} A${r},${r} 0 ${large} 0 ${x3},${y3} Z`}
            fill={colors[i % colors.length]} opacity={hover===null||hover===i?1:0.4} />;
        })}
      </svg>
      <ul className="space-y-1 text-sm">
        {data.map((d, i) => (
          <li key={i} className="flex items-center gap-2" onMouseEnter={()=>setHover(i)} onMouseLeave={()=>setHover(null)}>
            <span className="h-3 w-3 rounded-sm" style={{ background: colors[i % colors.length] }} />
            {d.label} — {((d.value/total)*100).toFixed(0)}%
          </li>
        ))}
      </ul>
    </figure>
  );
}
```

## Notes
- All charts read **sourced data**; put the underlying numbers + citations in `sources.json` and add a `<Cite />` near each chart.
- Keep one consistent color story across charts (accent = the company; neutral = peers).
- Test interaction after build; verify `"use client"` is present or hover/click won't work.
- For SWOT, value chain, 7S, BCG, Ansoff, business-model canvas: build as simple grid/flex layouts with the same tint tokens and hover-for-source chips — they don't need SVG.
