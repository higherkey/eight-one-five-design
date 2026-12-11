import { access, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const cli = fileURLToPath(new URL('./node_modules/@e1f/bitwright-webcore/dist/cli/index.js', import.meta.url));
const site = fileURLToPath(new URL('../../_site/', import.meta.url));
const targets = ['index.html', 'work.html', 'products.html', 'contact.html', 'privacy.html', 'terms.html', 'css/site.css'];

async function audit(file, cwd) {
  try {
    await access(file);
  } catch {
    console.error(`Required audit input unavailable: ${file}`);
    return { code: 2, output: "" };
  }
  const result = spawnSync(process.execPath, [cli, 'audit', file], {
    cwd, encoding: 'utf8', timeout: 30_000,
  });
  process.stdout.write(result.stdout ?? '');
  process.stderr.write(result.stderr ?? '');
  if (result.error) console.error(result.error.message);
  return { code: result.status ?? 2, output: result.stdout ?? "" };
}

if (process.argv.includes('--control')) {
  const dir = await mkdtemp(join(tmpdir(), 'eight1five-webcore-'));
  try {
    const invalid = join(dir, 'known-failure.css');
    await writeFile(invalid, '.probe { margin-left: 1rem; }\n');
    const valid = join(dir, 'valid.css');
    await writeFile(valid, '.probe { margin-inline: 1rem; }\n');
    const good = await audit(valid, dir);
    const bad = await audit(invalid, dir);
    const missing = await audit(join(dir, 'missing.css'), dir);
    if (good.code !== 0 || bad.code !== 1 || !bad.output.includes("CSS_LOGICAL_PROPERTIES") || missing.code !== 2) {
      console.error(`Controls did not fail as expected (valid: ${good.code}, violation: ${bad.code}, missing: ${missing.code})`);
      process.exitCode = 1;
    } else {
      console.log('Controls passed: known violation rejected and missing artifact reported.');
    }
  } finally {
    await rm(dir, { recursive: true });
  }
} else {
  const siteCodes = [];
  for (const target of targets) {
    console.log(`Auditing ${target}`);
    siteCodes.push((await audit(join(site, target), site)).code);
  }
  process.exitCode = Math.max(...siteCodes);
}
