#!/usr/bin/env node
// Citation gate: pings every URL in public/sources.json.
// FAILS (exit 1) on: 404/410, 5xx, network/timeout, or a deep link that
//   collapses to the site root / a bare locale root (content likely gone).
// WARNS (exit 0) on: 429 (rate-limited) and 401/403 (auth/paywall) — these are
//   common for legitimate Tier-1/2 primary sources (The Information, registries,
//   WAF/bot-walls) and must be verified manually, NOT auto-deleted. This matches
//   citation-rules.md ("paywalled/403 noted honestly").
//
// Usage: node scripts/check-links.mjs [path-to-sources.json]

import { readFile } from "node:fs/promises";

const PATH = process.argv[2] || "public/sources.json";
const TIMEOUT_MS = 15000;
const CONCURRENCY = 6;

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 " +
  "(KHTML, like Gecko) Chrome/124.0 Safari/537.36";

const pathOf = (u) => { try { return new URL(u).pathname.replace(/\/+$/, ""); } catch { return ""; } };
const hostOf = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } };
const registrable = (h) => h.split(".").slice(-2).join("."); // good enough for redirect-away detection

// One fetch attempt with its OWN timeout, so a slow HEAD never starves the GET.
async function attempt(url, method) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, {
      method,
      redirect: "follow",
      signal: ctrl.signal,
      headers: { "user-agent": UA },
    });
  } finally {
    clearTimeout(timer);
  }
}

async function check(src) {
  const url = src.url;
  const result = { id: src.id, url, status: 0, ok: false, note: "" };
  try {
    // HEAD first (cheap); fall back to GET when servers reject/!support it.
    let res = await attempt(url, "HEAD").catch(() => null);
    if (!res || res.status === 405 || res.status >= 400) {
      res = await attempt(url, "GET");
    }

    result.status = res.status;
    const finalUrl = res.url || url;
    const origPath = pathOf(url);
    const finalPath = pathOf(finalUrl);
    const localeRoot = /^\/[a-z]{2}([-_][a-z]{2})?$/i.test(finalPath); // /en, /zh-cn
    const collapsedToRoot =
      origPath !== "" && origPath !== finalPath &&
      (finalPath === "" || localeRoot || finalPath.length < 2);
    const crossHost =
      hostOf(url) && hostOf(finalUrl) &&
      registrable(hostOf(url)) !== registrable(hostOf(finalUrl));

    if (res.status === 429) {
      result.ok = true;
      result.note = "RATE-LIMITED (429) — re-check before deploy";
    } else if (res.status === 401 || res.status === 403) {
      result.ok = true; // do not auto-remove legitimate paywalled/bot-walled sources
      result.note = `AUTH/PAYWALL (${res.status}) — verify manually; do not auto-remove`;
    } else if (res.status >= 400) {
      result.ok = false;
      result.note = `dead (${res.status})`;
    } else if (collapsedToRoot) {
      result.ok = false;
      result.note = `redirected to root/locale (${finalUrl}) — deep link likely gone`;
    } else if (crossHost) {
      result.ok = true; // could be a legit move/CDN; flag for a human
      result.note = `cross-host redirect → ${hostOf(finalUrl)} — verify it still backs the claim`;
    } else {
      result.ok = true;
      result.note = `ok (${res.status})`;
    }
  } catch (e) {
    result.ok = false;
    result.note = `fetch failed: ${e.name === "AbortError" ? "timeout" : e.message}`;
  }
  return result;
}

async function pool(items, worker, size) {
  const out = [];
  let i = 0;
  const runners = Array.from({ length: size }, async () => {
    while (i < items.length) {
      const idx = i++;
      out[idx] = await worker(items[idx]);
    }
  });
  await Promise.all(runners);
  return out;
}

const raw = await readFile(PATH, "utf8").catch((e) => {
  console.error(`Cannot read ${PATH}: ${e.message}`);
  process.exit(2);
});

let sources;
try {
  const json = JSON.parse(raw);
  sources = Array.isArray(json) ? json : json.sources;
  if (!Array.isArray(sources)) throw new Error("no `sources` array");
} catch (e) {
  console.error(`Bad JSON in ${PATH}: ${e.message}`);
  process.exit(2);
}

// De-dupe by URL to avoid hammering the same host.
const seen = new Map();
for (const s of sources) if (s.url && !seen.has(s.url)) seen.set(s.url, s);
const unique = [...seen.values()];

console.log(`Checking ${unique.length} unique URLs (of ${sources.length} citations)...\n`);

const results = await pool(unique, check, CONCURRENCY);

const dead = results.filter((r) => !r.ok);
const limited = results.filter((r) => r.note.startsWith("RATE-LIMITED"));
const auth = results.filter((r) => r.note.startsWith("AUTH/PAYWALL"));
const crossHost = results.filter((r) => r.note.startsWith("cross-host"));

for (const r of results) {
  const warn = r.note.startsWith("RATE") || r.note.startsWith("AUTH") || r.note.startsWith("cross-host");
  const mark = !r.ok ? "❌" : warn ? "⚠️ " : "✅";
  console.log(`${mark} [${r.id || "?"}] ${r.status || "—"}  ${r.url}\n      ${r.note}`);
}

console.log(
  `\nSummary: ${results.length - dead.length}/${results.length} ok` +
    (limited.length ? `, ${limited.length} rate-limited` : "") +
    (auth.length ? `, ${auth.length} auth/paywall (verify manually)` : "") +
    (crossHost.length ? `, ${crossHost.length} cross-host (verify manually)` : "") +
    (dead.length ? `, ${dead.length} DEAD` : "")
);

if (dead.length) {
  console.error(`\n❌ ${dead.length} dead citation(s). Fix or remove them before handoff.`);
  process.exit(1);
}
console.log("\n✅ All citations resolve (review any ⚠️ manually).");
