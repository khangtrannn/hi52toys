# Visual Validation

Use this reference when producing baselines, diffs, and acceptance evidence.

## Three validation layers

Do not rely on one metric.

### 1. Functional and semantic
Verify:
- correct visible content and state;
- user-facing interactions;
- accessibility roles/names for important controls;
- no console errors attributable to the change.

### 2. Geometry
Compare region boxes and critical computed properties:
- x, y, width, height;
- gaps and container gutters;
- typography metrics;
- image boxes;
- sticky/fixed positions.

Geometry comparison identifies root causes that pixel diffs cannot explain.

### 3. Pixel output
Compare same-size screenshots and preserve:
- reference;
- actual;
- diff;
- numeric diff;
- environment metadata.

Pixel comparison is the final rendering check, not the only diagnostic.

## Deterministic environment

Pin or record:
- browser engine and version;
- Playwright version;
- OS/container;
- viewport and screen;
- device scale factor;
- headless/headed mode;
- locale and timezone;
- color scheme;
- reduced-motion preference;
- fixed time when needed;
- fonts;
- cookies and reference variant;
- local fixture/data state.

Generate and compare screenshots in the same environment. Do not compare a macOS baseline against a Linux run and interpret font anti-aliasing differences as application defects.

## Readiness protocol

Before capture:
1. Wait for a stable application-specific ready selector.
2. Await `document.fonts.ready`.
3. Await required visible images to be complete and non-zero in intrinsic size.
4. Wait for explicitly known asynchronous UI state.
5. Disable animations/transitions during screenshot capture.
6. Hide the caret.
7. Wait at least two animation frames after the last deliberate state change.
8. Verify no unexpected overlay, cookie banner, tooltip, or loading indicator is present.
9. Capture twice and check self-consistency.

Avoid blind fixed sleeps except as a documented last resort.

## Baseline stability calibration

Capture the same reference state at least twice.

Compute reference self-diff:
- `noiseRatio = differingPixels / totalPixels`.

Interpretation:
- near zero: stable;
- small localized difference: identify and isolate volatile region;
- broad difference: variant, font, animation, lazy loading, or rendering environment is not controlled.

The effective gate must not be stricter than measured environmental noise.

Recommended policy:
- user-agreed tolerance remains the target;
- effective pixel allowance may be raised only to accommodate documented baseline noise;
- large baseline noise is a blocker, not permission for a loose gate.

## Pixel comparison configuration

Expose, do not bury:
- color threshold;
- maximum differing pixels;
- maximum differing-pixel ratio;
- anti-alias handling;
- screenshot scope.

Start with Playwright/pixelmatch defaults when the repository has no policy, then tighten after the baseline is stable.

Do not invent a universal “pixel-perfect” ratio. A product-photo page, a text-heavy page, and a vector dashboard have different noise profiles.

## Section-first strategy

During implementation:
- compare the smallest stable region that contains the change;
- use identical clipping boundaries;
- validate full viewport after the region passes;
- validate full page last.

Full-page diffs can make every downstream section appear wrong because of one upstream height mismatch.

## Geometry tolerance

Use an explicit tolerance, usually low single-digit CSS pixels, based on:
- baseline stability;
- subpixel layout;
- browser rounding;
- the task’s fidelity requirement.

Treat repeated one-pixel drift across many children as a likely parent/grid problem.

## Dynamic content policy

Classify each changing element:
1. Controlled application data — fixture or seed it.
2. Time-dependent content — freeze time.
3. Reference-owned rotating content — lock the state when possible.
4. Third-party/out-of-scope content — hide or mask only with documentation.
5. Core in-scope content that cannot be stabilized — blocker or user-approved screenshot baseline.

Never mask an element merely because the implementation is wrong.

## Screenshot metadata

Store next to each capture:
- URL and final URL;
- case name;
- timestamp;
- browser/version;
- viewport/screen/DPR;
- locale/timezone/color scheme;
- preparation steps;
- hidden/masked selectors;
- screenshot scope;
- Git commit or working-tree identifier when available.

## Difference triage

Classify differences:
- **variant mismatch** — different data, locale, experiment, account, or campaign;
- **environment mismatch** — browser, OS, DPR, font, zoom;
- **geometry mismatch** — box position/size/layout;
- **typography mismatch** — font metrics, weight, line height, wrapping;
- **asset mismatch** — wrong image/icon/crop;
- **style mismatch** — color/border/shadow;
- **state mismatch** — hover/open/scroll/loading;
- **expected volatility** — documented dynamic content.

Fix the highest-level class first.

## Artifact retention

For every required case retain:
- `reference-pass-1.png`;
- `reference-pass-2.png`;
- `reference-self-diff.png`;
- `actual.png`;
- `diff.png`;
- `reference-metrics.json`;
- `actual-metrics.json`;
- `report.json`;
- `report.md`.

Do not update baselines as a way to make failures disappear. Baseline updates require an explicit reference change.
