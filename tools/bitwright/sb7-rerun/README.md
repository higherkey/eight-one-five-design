# eight1five SB7 rerun inputs

Inputs for a Bitwright run on the eight1five design homepage. The direct call to action is **Start your project**, which leads into the project form (not a plain "contact us"). Nothing here is part of the site build (`tools/**` is ignored by Eleventy).

- `facts.json`: the business facts Bitwright may use (pass with `--footprint`). Everything in it comes from the current site and its client work. Scope is small business websites only.
- `copy.json`: StoryBrand (SB7) homepage copy (pass with `--narrative`). It passes Bitwright's grounding check against `facts.json`.

## The two messages the copy is built on

- **What your business needs:** a website that meets your customers on their journey and makes it easy for them to connect with you.
- **What your customers need:** a website that makes them the hero, shows them you are the guide, and has no friction.

In SB7 the customer is the hero and the business is the guide, so on this homepage the small business owner is the hero and eight1five is the guide. The second message is worded so the owner's own customers are the hero of the owner's site.

## Open before a live run

- `phoneNumber` and `physicalAddress` are blank on purpose: no phone number goes on the site. Contact is `isaac@eight1fivedesign.com` plus the project form. J1 is a model judgment ("real business identity, valid contact information and sufficient qualification evidence", threshold 0.85) over the whole input, `rawTextContent` included, and that text names the email and the form. If J1 still stops the run on contact, add a city to `physicalAddress` before anything else. Do not change Bitwright's code for this.
- `content/contact.json` holds the email. Copy it to `dist-portals/eight1five-sb7/public/content/contact.json` before compiling so the pages show it. With no phone, Bitwright's call-to-action buttons point to the page's `#contact` section.
- Bitwright does not render forms. When the chosen concept is built into the site, the `#contact` section gets the project form from `src/contact.html` (it posts to formsubmit for the same email).
- No brand colour is set. Pass `--brand '#hex'` if you want one; otherwise Bitwright uses its default.
- Proof uses Exagrow only. Amy's Bakes is left out until it is ready to show.

## Run

```bash
bitwright run --footprint tools/bitwright/sb7-rerun/facts.json --narrative tools/bitwright/sb7-rerun/copy.json --lead eight1five-sb7
```

Needs Node.js 24 or later and `OPENROUTER_API_KEY` for the live gates.
