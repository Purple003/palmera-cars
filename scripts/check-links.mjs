#!/usr/bin/env node
/**
 * Explicit broken-link check for Palmera Cars.
 * Usage: start the app (`npm run build && npm run start` or `npm run dev`),
 * then run `npm run check:links [baseUrl]`.
 * Crawls seed pages, extracts internal hrefs, and verifies each returns < 400.
 */
const base = (process.argv[2] ?? process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const seeds = ["/fr", "/en", "/ar", "/fr/fleet", "/fr/conditions", "/fr/privacy"];

const seen = new Set();
const queue = [...seeds];
const failures = [];

async function fetchText(path) {
  const res = await fetch(new URL(path, base), { redirect: "follow" });
  return { status: res.status, text: res.status < 400 ? await res.text() : "" };
}

while (queue.length > 0) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  seen.add(path);
  try {
    const { status, text } = await fetchText(path);
    if (status >= 400) {
      failures.push(`${path} -> HTTP ${status}`);
      continue;
    }
    const hrefs = [...text.matchAll(/href="([^"#]+)(#[^"]*)?"/g)].map((m) => m[1]);
    for (const href of hrefs) {
      if (/^(https?:|mailto:|tel:|data:)/i.test(href)) continue;
      const clean = href.split("?")[0];
      if (clean && !seen.has(clean) && !queue.includes(clean)) queue.push(clean);
    }
    console.log(`OK  ${path} (${status})`);
  } catch (err) {
    failures.push(`${path} -> ${err instanceof Error ? err.message : String(err)}`);
  }
}

if (failures.length > 0) {
  console.error(`\nBroken links (${failures.length}):`);
  for (const f of failures) console.error(`  FAIL ${f}`);
  process.exit(1);
}
console.log(`\nAll ${seen.size} internal URLs OK.`);
