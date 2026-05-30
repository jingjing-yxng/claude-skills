# One-Pager Spec

The detailed specification for the editorial-style A4 one-pager produced by this skill. `SKILL.md` is the workflow; this doc is the format reference.

If you're Claude running the skill: you've been told to read this. Read it end-to-end before writing the output HTML. The skill produces low-quality output without this doc.

If you're a human reading the repo: this explains *why the one-pager looks the way it does* — the section schema, voice rules, palette logic, and the editorial choices that make it feel composed instead of generic.

---

## 1. What this format is

A **single-page A4 printed supplement** to something larger. The format assumes a fuller artifact exists somewhere (a website, a deck, a portfolio, a longer doc), and acts as the executive-summary handout. The footer always points to the canonical thing.

The output is a single self-contained `.html` file. The user opens it in a browser and prints to PDF (Cmd+P → Save as PDF). No build step, no install.

**Use it for:**
- **Candidacy** — applying for something (the `reference/page.html` example: Jordan Park for Senior PM)
- **Company sales / positioning** — single-page company brief (the `examples/cordial-ai.html` example)
- **Personal portfolio** — what you do, achievements, range
- **Product brief** — what it does, who it's for, why it wins
- **Proposal** — pitching a project or initiative

**Don't use it for:**
- Marketing landing pages (too dense, too print-y, no live CTAs)
- Resumes (the format isn't a resume — it makes an *argument*)
- Anything that needs more than one page of dense content

---

## 2. The two shipped examples

Read these alongside this spec — they show the format in two different modes.

| File | Subject type | Pitch angle | Palette |
|---|---|---|---|
| `reference/page.html` | Candidacy | Why this person fits the role | Navy + purple (editorial default) |
| `examples/cordial-ai.html` | Company | What it does + why now + ROI | Teal + amber (palette adapted to brand) |

Both use **the same** section structure, the same typography, the same rule mark, the same chip-label pattern. Only the palette and per-section content differ. That's the point.

---

## 3. Intake — do this BEFORE writing

Read the source carefully and extract these. If something doesn't exist or you can't verify it, flag it — don't fabricate.

| Slot | What to extract | Length |
|---|---|---|
| **Name + role line** | Who is the subject, what's the one-line positioning? | Name = 1-3 words; role = 6-12 words, rendered as small-caps mono |
| **Shield / mark** | A square logo, monogram, or institutional shield (13mm tall). For people, a monogram of their initials works. For companies, the logo. If none, propose an inline-SVG monogram. | Square aspect |
| **Contact** | 2 lines, right-aligned. URL + email is the default. | ≤ 30 chars per line |
| **Thesis** | The whole-page argument in 2-4 short sentences. The single most important slot. | 35-60 words. Must be true, specific, falsifiable. |
| **Three pillars** | Three repeatable contributions / capabilities / focus areas. Parallel structure. | Title: 2-4 words ending in period. Body: 25-40 words |
| **Asymmetric callout** | One important idea that doesn't fit the parallel pillars (e.g. "Why now", "Engineering-fluent", "Institutional memory"). Optional but usually improves the page. | Kicker: 2-3 words. Body: 30-45 words |
| **Concrete commitments** | 4-6 specific actions the subject will take / does. Each starts with a verb. | Each: 12-22 words |
| **Profile / background** | 3-5 credibility lines, each as `term: evidence` (definition list). One entry can be a logo strip. | Term: 1-3 words ending in period. Evidence: 15-30 words |
| **Logo strip** | 3-6 institutional marks (employers, schools, clients, press). Optical balance matters — heights differ per logo. | Square marks: ~10-14mm tall. Wordmarks: 4-7mm tall |
| **Supporting artifacts** | 2 specific products / features / projects, with icon + name + one-line description. Optional. | Icon: 12mm square. Desc: 15-30 words |
| **Close** | 1-2 italic serif sentences that reaffirm the thesis from a different angle. | 25-40 words |
| **Footer** | "This is a supplement — full version at X" | One line, ≤ 25 words |

**Red flags. Stop and ask the user before writing if:**
- You can't find or formulate a clear thesis from the source
- The "three pillars" feel forced (only 2 strong ones, or 4 that resist consolidation)
- There are no concrete commitments or specific artifacts to point to — without these the page reads as vague
- You'd have to invent employer names, dollar figures, or product details to fill slots

---

## 4. Visual system

### 4.1 Page

- **Format**: A4 (210mm × 297mm) — **hard locked** via `height: 297mm; overflow: hidden` on `.op-page`. Content that doesn't fit gets clipped, not paginated. This is intentional: it forces the writer to trim.
- **Margins**: `12mm 14mm 10mm` (top, sides, bottom)
- **Outer background** (the "desk"): warm gray, derived from neutrals
- **Page background**: white `#ffffff`
- **Shadow on screen**: `0 10px 44px rgba(0,0,0,0.20)` — removed in print
- **Print mode**: white body background, no shadow, `@page { size: A4; margin: 0 }`

### 4.2 Palette — defaults and adaptation

The reference (`reference/page.html`) uses the **editorial default**:

| Variable | Hex | Used for |
|---|---|---|
| `--primary` | `#0e2a52` (navy) | Display type, headings, rule, dt labels, navy chip |
| `--accent` | `#6e2b86` (purple) | Kicker text, commitment numerals, rule stub |
| `--ink` | `#211d17` | Default text |
| `--body-color` | `#2c2820` | Body paragraphs |
| `--muted` / `--muted-deep` | `#6c6357` / `#4a443a` | Role line, contact |
| `--faint` | `#9a9182` | Footer |
| `--line` / `--line-soft` | `#ddd6c6` / `#e4ddcd` | Section dividers, row dividers |
| `--desk` | `#e7e4dc` | Off-page background |
| `--callout` | `#f5f3ec` | Institutional-memory background |

**Adapting the palette per subject** (Cordial example shows this):

1. **Extract from source** — look at brand color, hero accents, logo. Identify a primary and an accent.
2. **Swap `--primary` and `--accent`** in the CSS `:root`. Don't change anything else unless the brand is aggressively cool/warm.
3. **Test that primary still reads white on it** — the navy-chip label is white-on-primary. If the new primary is light, pick a darker shade from the same hue.

**Hard rules:**
- Keep contrast: primary must read white on it
- Don't introduce more than 2 saturated colors
- Don't use red as primary unless the subject is editorial/news (red reads as a warning otherwise)
- Don't swap to 3+ font families — the trio is fixed

**Palette swap examples:**
- Tech / SaaS: teal `#0c3f4a` + amber `#c47d1c` (this is the Cordial example)
- Consumer / lifestyle: terracotta `#7a2e1f` + ochre `#c89a3a`
- Editorial / publication: black `#111` + red accent `#c1272d`
- Academic / institutional: keep the navy + purple default

### 4.3 Typography

Three font families, loaded from Google Fonts CDN in the `<head>`:

```html
<link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,wght@0,500;1,500&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500;600&display=swap" rel="stylesheet">
```

| Family | Role | When |
|---|---|---|
| **Newsreader** (serif, weight 500) | Display | Name (25pt), thesis (12pt), pillar titles (12.5pt), close (11.5pt italic) |
| **Inter** (sans) | Body | All paragraph text (9pt), commitment lines (9.6pt), app descriptions (8.6pt) |
| **JetBrains Mono** | Tracked uppercase labels | Role line (7.2pt), section labels (7.4pt), kickers (7.2pt), contact, footer (7pt) |

Tracking on uppercase mono: **0.15em – 0.18em**. This is what gives the page its "editorial supplement" feel — don't skip it.

**Don't swap fonts.** The trio is fixed. The visual identity *is* this typography choice — replacing it changes what the format means.

### 4.4 Rhythm

- **Section gap**: ~4-6mm between major sections
- **Bottom-half emphasis**: the two-column block uses inverted "navy chip" labels (white text on primary background) instead of the muted top-half labels. This signals *this is the dense, important half*. Top-half labels are mono-uppercase with a bottom border.
- **The signature rule**: 2px primary bar with a 26mm accent stub flush beneath it. Appears under the header and again above the close. This is the page's signature mark — keep it.

### 4.5 Optical balance details (often missed)

- **Per-logo heights**: square marks (institutional shields, app-icon-style logos) want ~9-11mm. Wide wordmarks ("MERIDIAN", "BLOCKWISE") want ~4-6mm. A single shared height makes square logos look tiny — but going taller than ~11mm on a square mark makes the background column overflow the A4 budget. Tune each logo individually in the `style="height: Xmm"` attribute on the inline SVG.
- **Definition-list `dt`s** end in a period and read as complete declarative beats: "Shipped." / "Trained." / "Recognized." Intentional — makes credentials feel composed instead of listy.
- **Numbered commitments** use zero-padded mono numerals (`01`, `02`...). The padding is what gives the column its visual spine.
- **Roman-numeral pillar kickers** (`Pillar I`, `Pillar II`, `Pillar III`) add ceremony. For less formal subjects, swap to `01 / 02 / 03` in mono.

---

## 5. Section-by-section schema

Sections appear in this order. Each shows **purpose → slots → per-subject adaptations**.

### §1 Header (`.op-head`)
**Purpose**: Establish who and what, immediately.
**Slots**: Shield/mark (left, 13mm), name (h1), role line (mono uppercase), contact lines (right).
**Adaptations**:
- **Candidate**: shield = monogram of initials. Name = person. Role = "Candidate · [role] · [org]"
- **Company**: shield = logo mark. Name = company. Role = tagline or category
- **Portfolio**: shield = monogram. Name = person. Role = practice ("Designer · Engineer · Writer")
- **Product**: shield = app icon. Name = product. Role = category + audience

### §2 Signature rule (`.op-rule`)
**Purpose**: Visual signature. Sets the tone.
**Keep as-is** — only the primary/accent colors change with palette swap.

### §3 Thesis (`.op-thesis`)
**Purpose**: Single-paragraph argument for the whole page.
**Voice**: Serif, primary color, 12pt. First-person if subject is a person. Third-person otherwise.
**Length**: 35-60 words. Must contain a claim, not a description.
**Test**: If you can replace the subject's name with a competitor's and the thesis still reads true, it's too generic.

Examples from the shipped pages:
- Candidate (Jordan Park): "A senior PM earns the role through shipped outcomes — not promises. I have shipped to millions of customers, leveled three PM teams through promotion, and turned ambiguous problem statements into measurable products."
- Company (Cordial): "Most AI support tools route tickets faster but make the experience worse. Cordial replies in your brand's voice, escalates on your team's rules, and learns from every ticket — without the AI tells that customers have learned to spot."

### §4 Three Pillars (`.op-pillars`)
**Purpose**: Three repeatable contributions / capabilities / focus areas.
**Slots**: Numeral kicker (`Pillar I` or `01`), title (2-4 words, period-ended), body (25-40 words).
**Adaptations**:
- Candidate: pillars = the role's expectations restated as "what I'd do"
- Company: pillars = core capabilities or value props
- Portfolio: pillars = practice areas ("Building products.", "Writing.", "Mentoring.")
- Product: pillars = the three core jobs the product does
**Rule**: Always exactly 3. If you have 2 strong + 1 weak, cut to 2 and rework — don't dilute. If you have 4+, consolidate.

### §5 Asymmetric callout (`.op-memory`)
**Purpose**: One important idea that doesn't fit the parallel structure of the pillars.
**Visual**: Callout-tinted background, left primary border, mono kicker, body.
**Adaptations**:
- Candidate: "Why this candidate uniquely" (Jordan's is "Engineering-fluent")
- Company: "Why now" (Cordial's example), or "What changed", or "What we don't do"
- Portfolio: a unique angle / origin story
- Product: a hero capability that doesn't parallel the others
**Skip if** you don't have something strong here. Empty callouts feel forced.

### §6 Two-column emphasized block (`.op-cols`)
The dense bottom half. Both columns use the navy chip label.

**Left column — Concrete commitments (`.op-commit`)**
**Purpose**: Specific actions. Turn the abstract argument into things the reader can imagine happening.
**Format**: Numbered ordered list, zero-padded mono numerals, row dividers.
**Length**: 4-6 items. Each 12-22 words. Each starts with an action verb.
**Adaptations**:
- Candidate: things you'd do in the role ("Concrete commitments")
- Company: things we ship to every customer ("What we ship")
- Product: things the product *does for you*
- Proposal: deliverables with timelines
**Voice**: Imperative, present-tense, concrete. "Pilot live in 5 business days" not "rapid implementation."

**Right column — Profile / background (`.op-bg`)**
**Purpose**: Credibility. The case for trusting the page.
**Format**: Definition list. `dt` = 1-3 word category ending in period. `dd` = the evidence.
**Length**: 3-5 entries.
**Adaptations**:
- Candidate: "Shipped." / "Trained." / "Recognized." / "Operating range."
- Company: "Used by." / "Funded." / "Built by." / "Measured."
- Product: "Adopted by." / "Built on." / "Measured." / "Compared to."
- Portfolio: "Built." / "Shown." / "Recognized." / "Range."
**Special slot**: one entry's `dd` can be a logo strip — do this *once*, not multiple times.

### §7 Supporting artifacts (`.op-apps`)
**Purpose**: Concrete things that already exist. Proof.
**Format**: 2-up grid, each item = icon (12mm square, rounded 2.4mm corners, subtle shadow) + name + one-line description.
**Length**: 2 items. (4-up is possible but loses density on A4.)
**Adaptations**:
- Candidate: products built, papers published, programs run (label: "Recently shipped")
- Company: signature features or modules (label: "Inside the product")
- Product: integrations or capabilities (label: "What's inside")
- Portfolio: marquee projects (label: "Selected work")
**Skip if** the artifacts aren't strong enough to stand alone with a one-line description.

### §8 Close (`.op-close`)
**Purpose**: Reaffirm the thesis from a slightly different angle. Close the loop.
**Voice**: Italic Newsreader, 11.5pt, primary color. ~2 sentences, 25-40 words.
**Rule**: Don't restate the thesis verbatim. Move the camera — if the thesis was about *capability*, close with *commitment*, or vice versa.

### §9 Footer (`.op-foot`)
**Purpose**: Pointer to the canonical longer artifact.
**Format**: Tiny mono caption, faint color, pinned to page bottom via `margin: auto 0 0`.
**Template**: "[Type] supplement · the full version is at [url]"

---

## 6. Editorial voice rules

These are what make the writing feel like this. Apply to every section.

1. **Concrete over abstract.** "Pilot live in 5 business days" not "rapid implementation." If a sentence could appear on any candidate/company's page, rewrite it.
2. **Short titles end in periods.** "Shipping under ambiguity." not "Shipping under ambiguity". Period-ended fragments read as composed declarations.
3. **One verb per commitment.** Each commitment is one action, not a paragraph. If it has two, split it.
4. **Em-dashes for clauses, not commas.** The reference uses em-dashes heavily. Keeps the rhythm crisp.
5. **Quantify when possible.** "$12M ARR", "280K tickets", "two patents". Specific numbers beat adjectives.
6. **No hedging language.** Cut "I hope to", "I aim to", "I would like to", "we strive to". Use indicative: "I will" / "we do".
7. **Name names.** Real partners, real institutions, real products. Vague references ("a leading firm") read as evasive on a one-page document. (When the *source* is anonymous, leave the slot empty rather than invent.)
8. **Use "and" sparingly in titles.** A title with "and" is two ideas — pick one.
9. **First word matters.** Each commitment, each `dt`, each pillar title — the first word does the heavy lifting. Make it the strongest one.
10. **Don't reuse the thesis's keywords in the close.** Different vocabulary = the page feels argued, not repeated.

---

## 7. Adaptation modes

### 7.1 Keep the editorial aesthetic + default palette
Subject is a candidate, an academic/institutional context, an editorial brand, a serious proposal. Match `reference/page.html`. Vary only content.

### 7.2 Keep the editorial aesthetic + swap palette
Subject is a company, consumer brand, tech product. Keep typography trio, A4 format, structure, label patterns. Swap primary + accent. See `examples/cordial-ai.html` as the worked example.

### 7.3 Structural swap
Some sections don't apply. Common drops:
- No asymmetric callout (§5) if there's no strong "meta" point
- No supporting artifacts (§7) if the pillars already cover everything
- Logo strip can move from the background list to its own section if it deserves more room

Don't drop the thesis, pillars, commitments, or close — those are the spine.

---

## 8. Quality checklist (run before declaring done)

**Visual:**
- [ ] Footer line is visible (if it's clipped, content above is overflowing the A4 budget — trim)
- [ ] Logo strip is optically balanced — no logo looks much bigger or smaller than the others
- [ ] Square logo marks are 9-11mm tall (taller pushes the background column over the A4 budget)
- [ ] Navy chip labels appear only in the bottom-half block (commitments + background)
- [ ] Top-half labels are mono-uppercase with bottom border, not chips
- [ ] The signature rule appears twice: under the header, and above the close
- [ ] Primary color has enough contrast that white text reads on it (chip labels)

**Content:**
- [ ] Thesis makes a falsifiable claim, not a description
- [ ] Each pillar title is 2-4 words and ends with a period
- [ ] Commitments are all verb-led
- [ ] Background entries are all `term: evidence`, term ends with period
- [ ] Close doesn't restate the thesis verbatim
- [ ] Footer points to the longer canonical artifact

**Voice:**
- [ ] No hedging verbs ("hope", "aim to", "would like to", "strive to")
- [ ] No generic phrases that would survive a subject swap
- [ ] Every number that could be specific *is* specific
- [ ] Nothing fabricated — every claim is in the source

---

## 9. Files in this skill

```
one-pager-skill/
├── SKILL.md                   ← skill workflow (what Claude does on invoke)
├── SPEC.md                    ← this doc
├── reference/
│   └── page.html              ← primary structural reference (Jordan Park, candidacy, navy palette)
└── examples/
    └── cordial-ai.html        ← second example (Cordial AI, company sales, teal palette)
```

Each `.html` file is fully self-contained:
- All CSS inlined in a `<style>` block in `<head>`
- Fonts loaded from Google Fonts CDN via `<link>`
- All images inlined as SVG (no external image dependencies)
- Opens in any modern browser by double-click
- Prints to A4 PDF via Cmd+P → Save as PDF

---

## 10. Known constraints

- **A4 is not US Letter** (210×297mm vs. 8.5×11in). If printing in the US, the page sits centered on letter paper with white margins. Change `@page` and `.op-page` width to `8.5in`/`11in` if a Letter-native version is needed.
- **No dark mode.** The page assumes white background, dark ink. The desk color `#e7e4dc` is the only "background" choice.
- **Print fidelity.** All page units are in millimeters (`mm`), not pixels. Deliberate for predictable print output — don't convert to px when editing.
- **Single HTML file by design.** No external CSS, no external JS, no external images (all SVG inline). The file should still render correctly if opened offline *after* fonts have loaded once (browser cache).
- **Google Fonts dependency.** The page needs an internet connection on first render to load Newsreader, Inter, and JetBrains Mono. After that, browser cache covers it. If shipping fully offline, consider inlining the fonts as base64 in the CSS (heavy — adds ~500KB).
