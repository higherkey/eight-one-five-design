# Concept sites (fictional businesses)

**These three businesses are made up.** Every name, address, phone number, email, review and price here is fictional test data. They are concept sites, not client work, and must never be presented as real businesses or real clients.

| Folder | Business | Kind |
| --- | --- | --- |
| `ridgeline-plumbing` | Ridgeline Plumbing & Drain | Plumber (service area) |
| `lantern-street-coffee` | Lantern Street Coffee | Coffee shop |
| `tidy-paws-grooming` | Tidy Paws Grooming | Dog and cat groomer |

Each folder has `facts.json` (pass with `--footprint`), `copy.json` (SB7 copy, pass with `--narrative`, passes Bitwright's grounding check) and `content/contact.json` (copy into the portal's `public/content/` before compiling). Facts follow the newest source for each business (its social page), so they include the planted updates (new prices, hours, staff).

## Run (on Isaac's machine, with his Bitwright checkout)

```bash
for slug in ridgeline-plumbing lantern-street-coffee tidy-paws-grooming; do
  bitwright run --footprint tools/bitwright/concept-sites/$slug/facts.json \
    --narrative tools/bitwright/concept-sites/$slug/copy.json --lead concept-$slug
done
```

Needs Node.js 24 or later and `OPENROUTER_API_KEY` for the live gates.

## Where the output lands on the site

Copy each `dist-portals/concept-<slug>/public/` into the site at `src/concepts/<slug>/` on a preview branch (for example `bitwright/concept-sites`), add the Eleventy passthrough, and push for a Cloudflare preview. Nothing goes to `main` without Isaac's yes.

Every concept page needs a small label that stays visible without getting in the way, for example a corner tag or footer note reading "Concept site · made-up business". Keep it on every page. Each concept page also needs its photo-credits line from that business's `CREDITS.md` (Pexels photos, listed in `facts.json` `storefrontPhotos` for the hero and `content/photos.json` for the gallery; copy `content/photos.json` next to `content/contact.json` in the portal's `public/content/`). Once the sites exist, the work page gets a **Concept sites** section next to Exagrow, labeled as concept sites, not client work.
