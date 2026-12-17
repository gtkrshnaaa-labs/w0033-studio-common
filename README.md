# Studio Common Branding Agency

Built and maintained by [gtkrshnaaa](https://github.com/gtkrshnaaa).

Design stock branding agency site with case studies, capability notes, studio profile, and an interactive project brief builder.

The product requirements live in [docs/prd.md](docs/prd.md). The site renders directly from `file://` with no build step and ships with an unprivileged nginx container and Playwright coverage.

## Design Direction

Swiss editorial agency index with warm paper, black rules, electric cobalt, acid lime, Archivo 900, and Instrument Serif accents. A sharp, print-inspired agency index: oversized Archivo headlines, numbered work rows, black rules with zero rounded cards, mono annotations, cobalt and lime signal blocks, and an editorial serif for pull quotes. All visual styling lives in a single bespoke `src/styles/site.css`.

## Features

- Case-study index with discipline filter buttons, live result count, and empty-safe filtering.
- Six case-study detail pages with challenge, approach, outcome metrics, and deliverables.
- Brief builder with project type chips, service checkboxes, range slider, timeline select, live summary, validation, and localStorage persistence.
- Capability page with numbered service rows, process steps, and engagement notes.
- Studio page with manifesto, team blocks, awards ledger, and contact details.
- Six Three.js branding artifact renders used across hero, work cards, and detail pages.

- Bespoke Three.js scene renders captured through headless Chromium and optimized to 720px PNGs.
- Accessibility: skip link, keyboard focus states, live status regions, and automated axe checks.

## Pages

| Route | Purpose |
| --- | --- |
| `index.html` | Home with editorial hero, ticker, selected work rows, capabilities, quote, client roster, and CTA |
| `pages/work.html` | Case-study index with discipline filters and result count |
| `pages/work/<slug>.html` | Six case-study pages with challenge, approach, outcome, metrics, and deliverables |
| `pages/services.html` | Five capability rows, process steps, and engagement notes |
| `pages/studio.html` | Studio manifesto, team, awards ledger, and contact details |
| `pages/brief.html` | Interactive project brief builder with live summary and saved confirmation |

## Local Preview

Open `index.html` directly in a browser, or serve over HTTP:

```bash
python3 -m http.server 4342 --bind 127.0.0.1
```

## Container Deployment

```bash
./scripts/sh/deploy.sh
```

Published on `http://127.0.0.1:4342` by default. Override with `HOST_PORT=4442 ./scripts/sh/deploy.sh`. Other commands: `./scripts/sh/redeploy.sh` and `./scripts/sh/teardown.sh`.

## Automated Tests

```bash
npm ci --ignore-scripts --no-audit --no-fund
npx playwright install chromium
npx playwright test --config tests/playwright.config.js
```

## Three.js Visual Renders

```bash
npm run render:visuals
```

The renderer is at `scripts/tools/render-visuals.js` with scene builders in `scripts/tools/renderer.js`. Visual metadata lives in `src/data/visuals.data.js`.

## Architecture

```text
w0033-studio-common/
├── index.html
├── pages/
├── assets/images/visuals/
├── src/
│   ├── styles/site.css
│   ├── data/visuals.data.js
│   └── main.js
├── scripts/sh/, scripts/tools/
├── docker/
├── tests/
├── docs/prd.md
├── tasks/
├── package.json, package-lock.json
├── LICENSE
└── README.md
```
