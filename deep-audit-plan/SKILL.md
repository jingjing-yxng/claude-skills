---
name: deep-audit-plan
description: Front-load understanding before complex work — deeply read the material, audit it, ask targeted clarifying questions, then plan, stopping for approval before any implementation. Use when the user gives files, a codebase, a PDF, or a website plus a non-trivial task (build a feature, refactor, redesign, rewrite, migrate), or says "understand this deeply", "rigorous audit", "map this out", "ask me clarifying questions", or "go into plan mode". SKIP simple one-step actions: deleting or renaming a file, fixing a typo, a single obvious edit, quick lookups, or pure Q&A.
argument-hint: "[files or task to plan]"
effort: high
---

# Deep Audit & Plan

A disciplined front-loaded workflow: **understand → audit → clarify → plan**, then stop and hand back for approval. The goal is to never jump straight to implementation on a complex task. Do the thinking first, surface the trade-offs, and get alignment before any code or content changes.

This skill ends at an approved plan. Do **not** implement until the user approves the plan and signals to proceed.

## Step 1 — Understand deeply (exhaustively, then prove it)

"Deeply" means **exhaustive coverage, not sampling.** First detect what kind of material this is, then cover *all* of it. Never read a fraction and extrapolate.

- **Document / PDF / slides** — determine the total page (or section) count, then read **every page, every word**, in batches (the `Read` tool takes page ranges; up to 20 pages per call, so make multiple calls for longer docs). Do not stop after a few pages and infer the rest.
- **Website / URL** — fetch the entry URL, then **crawl the site exhaustively**: extract every link that stays on the same site, fetch each reachable internal page, and repeat breadth-first until every page belonging to the site has been read. **Stay inside the site** — do *not* follow links that leave the domain (cited sources, external references, social links, etc.). Note that those external links exist, but don't audit their contents. The goal is to understand the website's *own* pages deeply, all of them.
- **Codebase / folder** — enumerate the files, then read every relevant one. Fan out parallel `Explore` agents to sweep different areas concurrently at scale, then synthesize. Don't serialize what can be read in parallel.
- **Multiple sources handed over** — launch **one agent per source, in parallel** (a single message with multiple `Agent` calls), each applying the appropriate per-modality protocol above to its own source. Then synthesize their findings. Each agent returns its own coverage report; combine them into the overall report. Skip no source.

While reading, go past the surface: trace the actual logic, data flow, and dependencies; note the *intent* behind the material, not just what it literally says; map how the pieces connect (what calls what, where the seams are); and capture the conventions already in place (naming, structure, tone, style) so anything proposed later fits in.

**Close Step 1 with a coverage report** so the depth is provable, not assumed — e.g. "Read all 47 pages." / "Crawled all 23 internal pages; external links noted, not followed." / "Read 18 of 18 source files." If anything is unreadable, missing, or contradicts how the user described it, surface it here before moving on.

## Step 2 — Rigorous audit

With understanding in hand, audit the material critically:

- **Correctness** — bugs, broken logic, edge cases, incorrect assumptions.
- **Consistency** — internal contradictions, mismatched patterns, drift between similar pieces.
- **Risk** — fragile spots, things likely to break under the proposed change, hidden coupling.
- **Gaps** — what's missing, unhandled, or under-specified.
- **Quality** — for content: tone/clarity/structure issues; for code: reuse, simplification, dead paths, efficiency.

Report findings concisely, grouped by theme, most important first. Reference specifics with `file_path:line` (or page/URL) so they're clickable. This audit feeds both the questions and the plan.

## Step 3 — Clarify (relevant axes only)

Before planning, ask the user targeted clarifying questions — but **only on the axes that actually matter for this specific task.** Do not ask a fixed template every time; pick what's genuinely ambiguous and consequential.

Consider these axes and select the 2–4 that matter most here:

- **Tone** — voice, register, formality, personality
- **Style** — visual/writing style, conventions, references to match
- **Design** — layout, aesthetics, component choices, UI patterns
- **Logic** — business rules, behavior on edge cases, what "correct" means
- **Flow** — user journey, sequence of steps, navigation
- **UI** — interaction details, states, responsiveness
- **Scope** — what's in vs. out, how far to go, what to leave alone
- **Constraints** — perf, deadlines, dependencies, things not to touch

Use the `AskUserQuestion` tool so the user can pick fast. Skip axes that are already unambiguous from the material or the request — asking obvious questions wastes their time. If the task involves visual direction and the user tends to redirect with reference photos, explicitly invite a reference before committing (see their working-style preference).

## Step 4 — Plan mode

Once questions are answered, enter plan mode (call `EnterPlanMode`) and produce a concrete implementation plan:

- Order the work into clear, logical steps.
- Call out the critical files/areas each step touches.
- Note architectural trade-offs and the choice made for each.
- Flag anything still uncertain or risky, and how the plan handles it.
- Keep it mapped-out and specific — this is the blueprint, not a vague outline.

For a genuinely complex design space, consider spawning a `Plan` agent (or several with different framings) and synthesizing the strongest plan.

Present the plan via `ExitPlanMode` for approval. **Stop there.** Do not start implementing until the user approves and tells you to proceed.

**After the plan is approved**, write it — together with the clarifying answers from Step 3 — to `plan-<short-slug>.md` in the working project's root, so it survives context compaction and can guide the implementation phase later. (This happens only *after* approval, so it doesn't violate "stop at the plan.")

## Reminders

- The whole point is to front-load thinking. Resist the urge to "just start" — that's what this skill exists to prevent.
- Match the existing conventions of whatever you're working on (the user cares about fit — tone, aesthetic, code idiom).
- Honor the user's standing preferences (e.g. simplest targeted fix first for UI; correct file format before editing; deep structural changes for rewrites).
