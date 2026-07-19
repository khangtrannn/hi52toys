# Reference Inspection

Use this reference during the inspection and specification phases.

## Inspection order

Inspect from broadest cause to smallest detail:

1. Rendering context and reference variant.
2. Page landmarks and major regions.
3. Container system and layout algorithms.
4. Typography.
5. Images and media.
6. Component details.
7. Responsive transformations.
8. Interaction states.
9. Motion.

A correct child style cannot compensate for an incorrect parent layout.

## Establish the reference variant

Record:
- final URL after redirects;
- viewport, screen size, DPR, and zoom;
- browser and platform;
- locale, language, timezone, country, currency;
- color scheme and reduced motion;
- cookies, consent, authentication, experiment flags;
- visible announcement/campaign variant;
- timestamp;
- scroll position;
- open/closed UI state.

Capture a small reference screenshot containing variant-identifying content.

## Build the page inventory

Record all visible regions in visual order. For each region:
- semantic role;
- stable identifying text;
- reference selector used only for measurement;
- desktop/mobile presence;
- repeated component type;
- interaction states;
- source asset/data;
- screenshot boundary.

Prefer stable semantic or structural selectors. Do not depend on obfuscated classes unless no better measurement selector exists.

## Geometry extraction

For each important region, capture:
- `getBoundingClientRect()` values;
- scroll dimensions;
- computed display, position, inset, z-index, overflow;
- box sizing;
- width/min/max width;
- height/min/max height;
- margin, padding, border widths;
- grid/flex properties;
- gap, row gap, column gap;
- transform and transform origin;
- aspect ratio;
- object fit and object position.

Measure both the region and its immediate layout parent.

Round only for presentation. Preserve raw values in JSON evidence.

## Typography extraction

Capture:
- rendered font family;
- font size;
- font weight;
- font style;
- line height;
- letter spacing;
- text transform;
- text decoration;
- white space;
- word break and overflow wrap;
- text alignment;
- number of rendered lines;
- text bounding box.

Check `document.fonts` and confirm the intended font loaded. A fallback font can change every downstream width and height.

To estimate rendered line count:
- use `Range.getClientRects()` for text nodes when practical;
- otherwise compare element height against computed line height and inspect manually.

## Color and decoration extraction

Capture computed:
- color and background color;
- background image/gradient;
- border colors/styles;
- border radius;
- box shadow;
- opacity;
- filter/backdrop filter;
- outline;
- mix-blend-mode;
- clip path and masks.

Computed styles do not fully describe rasterized appearance. Preserve screenshots for gradients, images, anti-aliasing, and compositing.

## Images and assets

For each image:
- source URL;
- `currentSrc`;
- intrinsic width/height;
- rendered box;
- aspect ratio;
- object fit/position;
- loading state;
- responsive source selection;
- crop/clipping container;
- alt text;
- whether the asset may be reused.

Do not download or reuse assets unless the user has rights to them. When unavailable, request or use an approved equivalent and mark the expected visual deviation.

## Responsive triangulation

Inspect each required viewport independently.

For uncertain breakpoints, probe widths around the transition:
- start with known desktop and mobile widths;
- binary-search the width where layout changes;
- record the observed breakpoint range;
- implement according to repository conventions while preserving the observed behavior.

Record transformations, not only values:
- grid column count changes;
- nav becomes drawer;
- content reorders;
- elements hide/show;
- gutters change;
- typography scales;
- image crop changes;
- carousels change visible item count;
- sticky/fixed behavior changes.

## Interaction states

Capture each required state separately:
- default;
- hover;
- keyboard focus;
- active/pressed;
- selected/current;
- expanded/collapsed;
- drawer/menu/modal open;
- loading/skeleton;
- empty/error;
- carousel positions;
- meaningful scroll positions.

Record exact preparation steps so local and reference can enter equivalent states.

## Evidence table format

For every important measurement, record:

| Region | Property | Reference value | Evidence source | Confidence | Notes |
|---|---|---:|---|---|---|
| Header | height | 92px | computed rect | observed | desktop 1440 |
| Product title | line count | 2 | screenshot + range rects | observed | fixed content |
| Mobile nav breakpoint | 768–799px | viewport probes | inferred range | medium | inspect more if critical |

Use confidence values:
- **observed** — directly measured;
- **derived** — calculated from measurements;
- **inferred** — best explanation of incomplete evidence;
- **unknown** — unresolved and not safe to guess.
