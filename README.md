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

## Installation

Copy any skill folder into your Claude Code skills directory:

```bash
# deep-audit-plan
cp -r deep-audit-plan ~/.claude/skills/

# one-pager
cp -r one-pager ~/.claude/skills/
```

Then invoke a skill by its name (e.g. `/deep-audit-plan` or `/one-pager`), or let it auto-trigger on a matching task.

To grab everything at once:

```bash
git clone https://github.com/jingjing-yxng/claude-skills.git
cp -r claude-skills/*/  ~/.claude/skills/
```
