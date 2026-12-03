// Capture portfolio screenshots with headless Edge and convert them to WebP.
// Usage: node tools/capture-portfolio.mjs [slug ...]   (Windows; set EDGE_PATH to override the browser)
// Output: assets/portfolio/<slug>-1280.webp, <slug>-640.webp (desktop) and <slug>-mobile.webp (390 wide).
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL, fileURLToPath } from 'node:url';
import sharp from 'sharp';

const edge = process.env.EDGE_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
// Fictional Bitwright test business; lives outside this repository, so it is skipped when absent.
const fixture = process.env.BITWRIGHT_FIXTURE || 'Z:/Programming/e1f/.readiness/e1f-orchestrator-review/dist-portals/bitwright-fixture-smoke/public';

const targets = [
  { slug: 'kipu', url: 'https://kipu.eight1fivedesign.com/' },
  { slug: 'board-game-hub', url: 'https://board-game-hub-alpha.vercel.app/' },
  { slug: 'choosewho', url: 'https://higherkey.github.io/choosewho/' },
  { slug: 'toothpaws', url: 'https://eight1fivedesign.com/toothpaws/' },
  { slug: 'amys-bakes', url: 'https://higherkey.github.io/amys-bakes/' },
  { slug: 'exagrow', url: 'https://exagrow.com/' },
  ...[1, 2, 3].map((n) => ({ slug: `bitwright-concept-${n}`, file: join(fixture, `concept-${n}`, 'index.html') })),
];

const only = process.argv.slice(2);
const outDir = new URL('../assets/portfolio/', import.meta.url);
mkdirSync(outDir, { recursive: true });
const tmp = join(tmpdir(), 'e1f-capture');
mkdirSync(tmp, { recursive: true });

function shoot(url, width, height, png) {
  rmSync(png, { force: true });
  execFileSync(edge, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--mute-audio',
    `--window-size=${width},${height}`, '--virtual-time-budget=8000', `--screenshot=${png}`, url], { stdio: 'ignore', timeout: 60000 });
  if (!existsSync(png)) throw new Error(`no screenshot for ${url}`);
}

for (const t of targets) {
  if (only.length && !only.includes(t.slug)) continue;
  if (t.file && !existsSync(t.file)) { console.log(`skip ${t.slug}: ${t.file} not found`); continue; }
  const url = t.url || pathToFileURL(t.file).href;
  const desk = join(tmp, `${t.slug}-desk.png`);
  const mob = join(tmp, `${t.slug}-mob.png`);
  shoot(url, 1440, 900, desk);
  shoot(url, 390, 844, mob);
  for (const w of [1280, 640]) await sharp(desk).resize({ width: w }).webp({ quality: 78 }).toFile(fileURLToPath(new URL(`${t.slug}-${w}.webp`, outDir)));
  await sharp(mob).webp({ quality: 78 }).toFile(fileURLToPath(new URL(`${t.slug}-mobile.webp`, outDir)));
  console.log(`ok ${t.slug}`);
}
