# Barklarm 4 website validation

Validated 2026-11-29 on branch `codex/barklarm-4-repositioning`.

## Build and site checks

- `npm run build` completed successfully.
- `npm run check` completed with 0 Astro errors, warnings, or hints. The site checker verified 33 legacy URLs, 35 indexable pages, links, anchors, and feeds.
- The shared workspace’s npm install stalled before dependency resolution. The exact lockfile dependencies installed in a temporary local copy; build and checks ran against the same source there.
- No production deployment was performed.

## Browser review

- Captured the homepage at 1440 px desktop and 390 px mobile widths.
- At both widths, the document fit the viewport and all product images loaded. The mobile navigation opened and closed, and the system, light, and dark theme controls switched themes.
- A DOM accessibility spot check found one page-level H1, no unnamed links or controls, no images missing alternative text, and no duplicate IDs.
- The product screenshots are labeled as synthetic sample data.

Screenshots: [desktop](barklarm-home-desktop.png) · [mobile](barklarm-home-mobile.png)

## Links and ecosystem

- Download buttons point to the Barklarm app’s [latest GitHub release](https://github.com/alvarolorentedev/barklarm-app/releases/latest), verified as v4.0.3 during this update.
- FlowGraph links to the [repository supplied by the product owner](https://github.com/alvarolorentedev/opencode-flowgraph).
- Iterchange is described as the umbrella ecosystem, but no official Iterchange page or repository could be verified, so no external URL was guessed.
