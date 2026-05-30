# Design & UX Audit (Phase 5)

A site that builds and passes the link/balance gates can still be ugly, cramped, or broken-looking. After the local build works, run a **critical design/UX audit** and fix what it finds before handoff. Be your own harshest design critic — the goal is intuitive, aesthetic, cohesive, and scannable, not just "it renders."

## How to run it

The dev server must be up (`npm run dev`) so pages can be inspected as rendered HTML/SVG. Two ways, escalate by ambition:

1. **Self-review (always do this).** Walk every page against the checklist below, at a **desktop width and a narrow/mobile width**. `curl` rendered HTML to confirm charts/labels aren't clipped and content isn't dumped in walls of text. Open the site (`open <url>`) and actually look.
2. **Multi-agent design audit (preferred for `standard`/`deep`).** Fan out one critic per dimension (data-viz, content density/readability, typography/hierarchy, color/cohesion, layout/spacing/responsive). Each critic reads the relevant components + `curl`s the running pages and returns concrete findings `{severity, where, issue, fix}`; synthesize into a deduped, prioritized fix list; apply; re-verify. (This is the same fan-out → synthesize pattern used elsewhere in the skill.)

Apply the fixes, rebuild, and re-inspect the pages you changed. Loop until the high/medium findings are gone.

## The audit checklist

**Data-viz (charts are the headline feature — get them right):**
- No tooltips, labels, or shapes **clipped at the SVG viewBox edges** — clamp tooltip x/y to stay on-canvas; flip a tooltip below its point if it would hit the top; give the viewBox top headroom.
- Edge data points and long labels don't overflow; rotate/truncate/wrap long axis labels.
- Absolutely-positioned chart elements (e.g. a Five-Forces ring) don't overlap or spill on narrow widths.
- Consistent number formatting across charts ($, %, units, thousands separators).
- Charts look like a **set**: same stroke widths, font sizes, corner radii, and the one accent-vs-neutral color story.

**Content density & readability (don't dump research into the UI):**
- Section/summary **callouts are a concise 1–2 sentence takeaway**, NOT a 150-word research paragraph. Detail belongs in the body.
- In the body, **bold the key statistics** (amounts, %, dates, counts, valuations) so the page is scannable.
- Short paragraphs, varied sentence length; no wall of text. Lists and tables where they help.

**Typography & hierarchy:** clear h1/h2/h3 scale; comfortable line length (~60–80 chars) and leading; the eye is guided from takeaway → evidence → sources.

**Color & cohesion:** accent + tints used consistently and tastefully; WCAG-AA contrast; cards/borders/radii/shadows consistent; the two-sided block reads as balanced (not one color shouting).

**Layout, spacing & responsive:** consistent vertical rhythm and section spacing; sidebar→drawer works; the mobile menu button doesn't overlap content; tables/charts scroll or reflow on mobile; balanced whitespace.

**Polish:** emoji favicon present; OG/meta set; no leftover scaffold cruft; hover/focus states; `prefers-reduced-motion` respected.

## Definition of done
No high-severity design findings; charts render cleanly at desktop and mobile with nothing clipped; callouts are tight takeaways with bolded-stat bodies; the site reads as one cohesive, intentional design.
