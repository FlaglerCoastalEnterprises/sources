// Run before every push: node check.mjs
// Fails if sources.json or suggestions.json doesn't parse, an entry lacks name/url/region/tier,
// or a source URL that was in the last commit has disappeared (entries are never deleted).
import { readFileSync } from "node:fs";
import { execSync } from "node:child_process";
const errs = [];
const parse = (t, l) => { try { return JSON.parse(t); } catch (e) { errs.push(`${l} does not parse: ${e.message}`); } };
const cur = parse(readFileSync("sources.json", "utf8"), "sources.json");
parse(readFileSync("suggestions.json", "utf8"), "suggestions.json");
if (cur) {
  if (!Array.isArray(cur.sources) || !cur.sources.length) errs.push("sources.json has no sources");
  else cur.sources.forEach((s, i) => ["name", "url", "region", "tier"].forEach(f => { if (!(f in s)) errs.push(`source ${i} (${s.name || "?"}) missing ${f}`); }));
  let old = null;
  try { old = JSON.parse(execSync("git show HEAD:sources.json", { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] })); } catch {}
  if (old && Array.isArray(cur.sources)) {
    const now = new Set(cur.sources.map(s => s.url));
    for (const s of old.sources || []) if (!now.has(s.url)) errs.push(`removed: ${s.url} (never delete; set "status":"check" instead)`);
  }
}
if (errs.length) { console.error("Check FAILED:\n- " + errs.join("\n- ")); process.exit(1); }
console.log(`Check passed: ${cur.sources.length} sources.`);
