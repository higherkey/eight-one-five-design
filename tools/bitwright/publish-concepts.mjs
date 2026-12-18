// Copies Bitwright portal output into concepts/<slug>/ for the preview branch.
// Made-up concept sites get a corner tag on every page and a Pexels credit line from CREDITS.md.
// Usage: node tools/bitwright/publish-concepts.mjs <dist-portals dir>
import fs from "node:fs";
import path from "node:path";

const portals = path.resolve(process.argv[2] ?? "dist-portals");
const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const siteRoot = path.resolve(here, "..", "..");
const out = path.join(siteRoot, "concepts");
const conceptSites = path.join(here, "concept-sites");

const jobs = [{ lead: "eight1five-sb7", slug: "eight1five", fictional: false },
  ...fs.readdirSync(conceptSites, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => ({ lead: `concept-${d.name}`, slug: d.name, fictional: true }))];

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
}

for (const job of jobs) {
  const from = path.join(portals, job.lead, "public");
  if (!fs.existsSync(path.join(from, "concept-1"))) { console.error(`skip ${job.slug}: ${from} not found`); continue; }
  const to = path.join(out, job.slug);
  fs.rmSync(to, { recursive: true, force: true });
  fs.cpSync(from, to, { recursive: true });
  if (!job.fictional) continue;
  const credits = fs.readFileSync(path.join(conceptSites, job.slug, "CREDITS.md"), "utf8");
  const names = [...credits.matchAll(/ by \[([^\]]+)\]\(/g)].map((m) => m[1]);
  const creditLine = names.length ? `<p class="concept-label__credit">Photos from <a href="https://www.pexels.com/">Pexels</a> by ${[...new Set(names)].join(", ")}.</p>` : "";
  for (const file of walk(to).filter((f) => f.endsWith(".html"))) {
    const html = fs.readFileSync(file, "utf8");
    const at = html.lastIndexOf("</body>");
    if (at < 0) continue;
    const label = `<link rel="stylesheet" href="/concepts/concept-label.css"><footer class="concept-label">${creditLine}</footer><aside class="concept-label__tag" aria-label="Concept site notice">Made-up business · test data</aside>`;
    fs.writeFileSync(file, html.slice(0, at) + label + html.slice(at));
  }
}
console.log("Published to", out);
