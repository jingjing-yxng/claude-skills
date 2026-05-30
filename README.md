# claude-skills

A collection of [Claude Code](https://claude.com/claude-code) skills.

A skill is a folder containing a `SKILL.md` file — frontmatter (`name` + `description`) plus markdown instructions that Claude loads on demand when a task matches.

## Skills

### [`deep-audit-plan`](./deep-audit-plan/SKILL.md)
A disciplined, front-loaded workflow for complex work: **understand → audit → clarify → plan**, then stop for approval before implementing.

- **Exhaustive understanding** — reads every page of a PDF, crawls every internal page of a website (external links noted, not followed), reads all relevant files in a codebase, and launches one parallel agent per source when given several. Closes with a provable coverage report.
- **Rigorous audit** — correctness, consistency, risk, gaps, quality.
- **Targeted clarifying questions** — only the axes that actually matter (tone, style, design, logic, flow, UI, scope, constraints).
- **Plan mode** — maps the work out and stops for approval; persists the approved plan to a file.

### [`one-pager`](./one-pager/SKILL.md)
Turn any URL or pasted source into a single-page A4 editorial pitch summary — a self-contained `.html` file you open in a browser and print to PDF. No build step, no install.

- Works for a person (candidacy), company (positioning), portfolio, product, or proposal.
- Fixed editorial aesthetic; palette adapts to the source.
- Ships with a [`SPEC.md`](./one-pager/SPEC.md), worked [`examples/`](./one-pager/examples/), and [`screenshots/`](./one-pager/screenshots/).

### [`case-study`](./case-study/SKILL.md)
One-prompt, research-led **case-study website** about a real company: fan-out web research → adversarial verification → McKinsey-style framework analysis → a freshly-built, interactive, fully-cited Next.js site you review before deploying.

- **Neutral by design** — every section presents both the case-for and case-against and lets the reader conclude; a balance gate flags one-sided sourcing.
- **Native-language research** — for non-Anglophone companies it researches in the company's own language (e.g. Chinese sources for a Chinese company) and shows original-language quotes beside translations.
- **Citations that can't be faked** — every claim traces to a source fetched during the run; a build-time link checker fails on dead/redirected URLs.
- **Interactive, dependency-free visuals** — hand-rolled SVG charts (trajectory, peer bars, 2×2 positioning, Five Forces, donut) plus consulting frameworks.
- **Built-in design/UX audit** — a critical post-build pass (with a multi-agent option) that catches clipped charts, wall-of-text callouts, and incohesive design before handoff.
- Reference docs for [citation rules](./case-study/references/citation-rules.md), [neutrality](./case-study/references/neutrality.md), [native-language research](./case-study/references/native-language-research.md), [frameworks](./case-study/references/frameworks.md), [design system](./case-study/references/design-system.md) & [design audit](./case-study/references/design-audit.md), plus copy-in [gate scripts](./case-study/scripts/).

## Installation

Copy any skill folder into your Claude Code skills directory:

```bash
# deep-audit-plan
cp -r deep-audit-plan ~/.claude/skills/

# one-pager
cp -r one-pager ~/.claude/skills/

# case-study
cp -r case-study ~/.claude/skills/
```

Then invoke a skill by its name (e.g. `/deep-audit-plan`, `/one-pager`, or `/case-study`), or let it auto-trigger on a matching task.

To grab everything at once:

```bash
git clone https://github.com/jingjing-yxng/claude-skills.git
cp -r claude-skills/*/  ~/.claude/skills/
```
