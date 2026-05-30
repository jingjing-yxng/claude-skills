# Design System — building the chrome fresh each run

Generate a bespoke-feeling site per company. Do NOT copy a prior build's files verbatim. Use these patterns + `assets/` as a *language*, then theme it to the company.

## Visual principles

- **Editorial, not dashboard.** This is a research artifact people read. Generous whitespace, strong typographic hierarchy, content max-width ~760–860px for prose; full-bleed allowed for charts.
- **Calm base, branded accent.** Neutral warm-gray text on white (Notion-like tokens in `assets/globals.css.txt`), with ONE accent color pulled from the company's brand for links, active states, chart highlights, and pills. Derive the accent from the company's actual brand (e.g. Stripe → indigo/purple, Spotify → green). Pick a tasteful, accessible shade; don't use the logo's exact neon if it fails contrast.
- **One typeface, well-set.** A clean variable sans (Inter, Geist) via `next/font`. Optionally a serif for the executive-summary lede to feel editorial. Tight tracking on headings.
- **Color with meaning.** Reuse a small tint set (gray/blue/green/yellow/red/purple) for callouts, confidence flags, and chart series — consistently (e.g. green = growth/positive, red = risk, yellow = key finding).

## Layout

- **Left sidebar nav** (desktop) / **drawer** (mobile): one entry per section + Sources + Methodology. Show the "as of {date}" stamp in the sidebar footer.
- **Page shell:** sidebar + scrollable main; prose in a readable column, charts can break wider.
- **Section page anatomy:** PageHeader (emoji/icon + title + subtitle + meta pills) → **a concise takeaway callout (1–2 sentences, the section's "so what" — NOT a 150-word summary)** → framework visual(s) → **body prose carrying the detail, with key statistics bolded** (amounts, %, dates, counts, valuations) for scannability → **a two-sided block (case-for vs. case-against / strengths vs. concerns)** with inline citations → tables → dated quote cards → closing neutral synthesis that names what's still contested.
- **Callout discipline:** callouts are for takeaways, warnings, and "what's contested" — short and scannable. If a callout runs longer than ~2–3 sentences, it belongs in the body. Reserve bold for genuine key figures, not whole sentences.
- **Home = Executive Summary:** neutral synthesis lede + 3–4 key-*question* cards (each links to its section) + a "what reasonable people disagree about" element + a hero visual (e.g. the trajectory chart or positioning map). Frame questions and the balance of evidence — not a verdict being sold.

## Interaction & motion

- **Interactive charts are the headline feature** (the user explicitly wants them). Every chart responds to hover (tooltips) and, where it adds insight, click (reveal evidence + source). See `assets/components.md`.
- Subtle scroll-reveal/fade on sections; never gratuitous. Respect `prefers-reduced-motion`.
- Sticky in-page TOC or back-to-top on long sections.
- Toggles (`<details>`) for deep-dive tangents so the main read stays clean.

## Credibility UI (signature of this skill)

- **Inline citation chips:** every claim that needs a source gets a small superscript/chip linking to the Sources entry. Hover → source title + tier.
- **Confidence flags:** small pills — High (green), Medium (yellow), Speculative (gray/red) — next to uncertain claims.
- **Two-sided blocks:** a paired "case-for / case-against" (or "bull / bear") component per section, so balance is visible at a glance, not buried in prose.
- **Stance & language mix:** the Sources page shows the supporting/critical/neutral split and the native-language share — visible proof of balance and depth.
- **Original-language quotes:** for translated quotes, show the English translation with the original-language text available (inline or in a toggle) and a "translated" note.
- **Tier badges** on the Sources page.
- **"As of {date}"** in the header/sidebar; **independent/not-affiliated disclaimer** in the footer and Methodology page.
- The **"Where this may be wrong"** and **"What reasonable people disagree about"** callouts, styled prominently (not buried).

## Accessibility & polish

- WCAG-AA contrast for the accent; don't rely on color alone (pair with labels/icons).
- Keyboard-navigable charts/toggles; `aria-label`s on interactive SVG.
- Responsive: sidebar→drawer, charts reflow, tables scroll on mobile.
- OG/Twitter meta + an **emoji favicon** so the browser tab and shared links look finished. Use a single company-evoking emoji as `src/app/icon.svg` (see `references/build-deploy.md`) — it's dependency-free and avoids shipping the company's trademarked logo as the site icon.

## Chart quality rules (hand-rolled SVG)
- **Never clip.** Tooltips/labels must stay inside the viewBox: clamp tooltip x to `[pad + boxW/2, W - pad - boxW/2]`, flip the tooltip below its point when it would hit the top, and give the viewBox top headroom. Edge data points and long labels must not overflow — truncate/wrap/rotate as needed.
- **Cohesive set.** All charts share stroke widths, font sizes, corner radii, and one accent-vs-neutral color story.
- **Consistent formatting.** Same number/unit/`%`/separator conventions across every chart.
- Verify rendered output (not just the build) — `curl` a chart page and confirm nothing is cut off. This is part of the Phase-5 design audit (`references/design-audit.md`).

## Theming checklist (do this per run)
1. Pick accent + verify contrast.
2. Set CSS tokens in `globals.css` (adapt `assets/globals.css.txt`).
3. Choose typeface(s).
4. Decide which framework visuals this company needs (from `frameworks.md`).
5. Build components, then pages.
