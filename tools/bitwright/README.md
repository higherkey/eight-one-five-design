# Bitwright tools for eight1five design

Pinned copies of the two Bitwright packages used on this site. They are development tools. The site build (`npm run build`) does not use them.

| Package | Version | Source | Provides |
|---|---|---|---|
| `@e1f/bitwright-webcore` | 0.2.0 | Bitwright Web Core source repository at `ee6df79` (`origin/main`) | `bitwright-webcore` CLI (`audit`, `tokens`, `typography`, `seo`), `bitwright-webcore-mcp` stdio server, library |
| `@e1f/bitwright-harness-tools` | 0.2.2 | Bitwright Harness Tools source repository at `f9c372e` (`origin/main`) | `bitwright-harness` CLI (`eval`, `verify`), `bitwright-harness-mcp` stdio server, `SystemOneClient` library |

The `.tgz` files in `vendor/` are the `npm pack` output of those commits. **They are not in git:** both source repositories are private and this repository is public, so `.gitignore` excludes `vendor/` and every `.tgz`. To install on a new machine, build the tarballs with the steps in [Updating](#updating) (needs access to the private repositories), then run `npm ci`.

## Install

Requires Node.js 24 or later (the `engines` field of both packages).

```bash
cd tools/bitwright
npm ci
```

## Use

- **Global install (this machine)**: both packages are installed globally from the vendored tarballs with `npm install -g --omit=peer`. The Web Core MCP server is registered at user scope as `bitwright-webcore`, so it works in every project. It audits paths relative to the folder Claude Code is running in.
- **Audit a page from the command line** (exit code 1 means error-severity violations were found):

  ```bash
  node_modules/.bin/bitwright-webcore audit ../../index.html
  ```

- **Decision gates**: `bitwright-harness eval batch.json` needs `OPENROUTER_API_KEY`. Set `BITWRIGHT_MOCK_DECIDERS=true` for an offline run; mock results are marked `mock: true`.

## Notes

- **Pushed versions only.** The Web Core source repository has an unpushed local commit, `959e1db`. It adds `audit --profile` and `--prefix`. It is not in this install, so `--profile` is rejected here.
- **Pi peers are omitted.** The harness declares the Pi packages as peer dependencies. `.npmrc` sets `omit=peer`, so they are not installed. The library entry point does not import them. Only `dist/pi/extension.js` needs Pi, which must be installed separately.
- **Checks at install time.** Web Core: 52 tests pass, 1 skipped (symlink creation is not permitted on this Windows machine). Harness: 60 tests pass, 1 fails with `EPERM` on symlink creation in the bin-link test. That is a Windows permission limit, not a code failure.
- **Known limit.** The Web Core auditor does not flag low contrast in inline `style` pairs. `color:#777` on `background:#888` passes, though the APCA contrast is far below the floor.

## Updating

1. In each source repository, check out the new commit and run `pnpm install --frozen-lockfile`, `pnpm build`, and `pnpm test`.
2. Run `npm pack` in each package and copy the `.tgz` into `vendor/`.
3. Update the version in `package.json` and the table above, then run `npm install` here and commit the lockfile change.
