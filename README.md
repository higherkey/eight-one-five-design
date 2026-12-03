# Eight One Five Design — Brand Foundation & System Registry

> The official brand registry, design specifications, and core philosophy portal for Eight One Five Design.

[![standard-readme compliant](https://img.shields.io/badge/readme%20style-standard-brightgreen.svg?style=flat-square)](https://github.com/richardlitt/standard-readme)
[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen?style=flat-square)](https://eight1fivedesign.com/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://html.spec.whatwg.org/)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://www.w3.org/Style/CSS/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

This repository serves as the official **Source of Truth** and guiding beacon for **Eight One Five Design LLC** (stylized as **eight1five** or **e1F**). It outlines the core genesis, philosophical pillars, design system architecture, and technical structure of our studio ecosystem.

## Table of Contents

- [Background](#background)
- [Install](#install)
- [Usage](#usage)
- [Bitwright tools](#bitwright-tools)
- [License](#license)

## Background

Eight One Five Design is a boutique software development and digital design studio specializing in elegant web systems, robust workflow automation, and interactive gaming experiences. The studio represents a synthesis of strict technical engineering discipline and creative, immersive play.

### The Genesis: Ecclesiastes 8:15
Our identity is derived entirely from the scriptural perspective on the duality of human existence under heaven:
> *"So I recommend having fun... along with all the hard work God gives you under the sun."*

### Core Philosophical Pillars
1. **Work & Play**: High-performance systems and immersive play. *"Wisdom in Work. Joy in the Toil."*
2. **Wisdom**: Inquisitive logic and operational humility. *"Not even the wisest discover everything, no matter what they say."*
3. **Under the Sun**: Objective reality, absolute transparency, and clean, grounded architecture.
4. **Subtle Nobility**: Absolute user agency and premium craftsmanship (golden ratio `1.618` details).
5. **Essential Void**: Logical essentialism, margins, and psychological breathing room.

### Grounded Wisdom Design System
- **Headings**: Bitwright Web Core `artisan` display stack (Bahnschrift / DIN Alternate), with an optional Barlow SemiBold subset. Geometric and slightly brutalist.
- **Body & Interfaces**: the system UI stack (Segoe UI / San Francisco). No font download.
- **Print and Canva**: Barlow. See `docs/brand_guide.md`.
- **Layout Spacing**: Golden Ratio Scaling Base (`1.618`):
    - `--space-gutter`: `1.618rem`
    - `--space-section`: `2.618rem`
    - `--radius`: `0.809rem`
- **Color Mappings**: Warm Linen Structural (Light Theme) and slate Obsidian Authoritative (Dark Theme), as hex values in [style.css](style.css): `#FDFBF7` / `#0B0F19` base, `#D97706` shared amber accent.
- **Full brand rules**: [docs/brand_guide.md](docs/brand_guide.md) and [docs/canva_brand_pack.md](docs/canva_brand_pack.md).

### Codebase Architecture
- **[index.html](index.html)**: Home page, built on the Horizon layout. Other live pages: [portfolio.html](portfolio.html), [contact.html](contact.html), [privacy.html](privacy.html), and [terms.html](terms.html).
- **[_includes/layouts/horizon.njk](_includes/layouts/horizon.njk)**: Layout for every live page. Holds the header navigation with active-page highlighting, the Horizon styles, and the contact-form styles.
- **[_includes/layouts/base.njk](_includes/layouts/base.njk)**: Legacy layout. No page uses it now.
- **[about.html](about.html)**: Redirects to the portfolio page.
- **[style.css](style.css)**: Grounded Wisdom colour tokens, golden-ratio spacing and radius, and the Tailwind source. Loaded only by [play.html](play.html) and the legacy layout.
- **[app.js](app.js)**: Legacy tab navigation, case-study data, and theme toggle. Loaded only by the legacy layout, so live pages do not run it.
- **[play.html](play.html)**: Game index page. It is not linked from the site navigation.
- **[eleventy.config.js](eleventy.config.js)**: Eleventy setup: flat `.html` output and the passthrough copy list for the games and brand folders.
- **[tailwind.config.js](tailwind.config.js)**: Tailwind content paths and font variables.
- **[netlify.toml](netlify.toml)**: Build command (`npm run build`) and publish folder (`_site`).
- **[functions/](functions)**: Cloudflare Pages Functions for the hosted apps below.
- **[docs/](docs)**: Brand guide, Canva brand pack, web design notes, and feature traces.
- **[brand_marks/](brand_marks)**: Logo SVGs.

### Hosted apps
- **Toothpaws** (`/toothpaws/`): served by the Cloudflare Pages Function in `functions/toothpaws/[[path]].js`, which fetches the app from GitHub Pages at the edge, trying `higherkey.github.io/toothpaws/` and then `higherkey.github.io/brush-buddies/` (the repository's old name), so it works before and after the rename. Merges to that repository go live here with no copy step. Old `/brush-buddies/` links on this domain redirect to `/toothpaws/`.
- **Kipu** (`kipu.eight1fivedesign.com`): served by the Cloudflare Pages project that builds `higherkey/kipu` (production from `main`, previews from branches and PRs). `/kipu` and `/kipu/...` on this domain redirect there through `functions/kipu/[[path]].js`. Kipu loads from the site root, so it isn't proxied under a path.
- **Static games** (`/tectonic-siege/`, `/slow-burn-frontier/`, `/frontier/`, `/resonance/`, `/aether-dreadnought/`, `/seeded-courier/`, `/nested-terminals/`): built game folders copied to the site root, each with an entry page. Start from [play.html](play.html).

## Install

Requires Node.js 18 or later (the minimum for Eleventy 3).

```bash
npm install
```

## Usage

```bash
npm run dev    # Eleventy dev server at http://localhost:8815
npm run build  # Eleventy to _site/, then minified Tailwind CSS
```

## Bitwright tools

Development tools: Bitwright Web Core and Bitwright Harness Tools, pinned under [tools/bitwright/](tools/bitwright/README.md). The tools are installed globally for every project on this machine, and the Web Core MCP server is registered at user scope. To reproduce this repo's pinned versions, install them with `cd tools/bitwright && npm ci`. The site build does not depend on them.

---

## License

Built by [higherkey](https://github.com/higherkey). Standard copyright applies.
