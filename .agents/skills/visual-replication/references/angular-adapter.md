# Angular Adapter

Apply this reference only when the target repository is Angular.

## Discover before prescribing

Read:
- `package.json`;
- `angular.json`;
- TypeScript configuration;
- existing app bootstrap;
- route configuration;
- shared UI/design-system locations;
- global styles and token files;
- asset configuration;
- current test setup.

Follow the repository’s Angular version and conventions. Do not force a migration or new architecture during a visual replication task.

## Component boundaries

Choose boundaries from repeated visual/behavioral units:
- page shell;
- announcement/header/navigation;
- hero;
- category tile;
- product card;
- carousel/rail;
- newsletter;
- footer;
- overlay/drawer.

Avoid:
- one component per tiny wrapper;
- one giant page component;
- premature generic abstractions;
- abstractions that prevent exact layout.

Build one accurate instance first. Extract a reusable component after the visual contract is understood.

## Templates

Use semantic native elements where practical:
- `header`, `nav`, `main`, `section`, `article`, `footer`;
- buttons for actions;
- links for navigation;
- lists for repeated navigation/product groups;
- headings that preserve hierarchy.

Keep DOM order aligned with reading and keyboard order. Use CSS for visual arrangement where possible.

## State and change detection

Use the project’s established state style:
- signals, RxJS, store, or component state as already used;
- deterministic fixtures for visual tests;
- stable IDs and ordering.

Do not add state libraries for a cloning task.

Use the repository’s change-detection conventions. `OnPush` or zoneless behavior is not a visual-replication requirement by itself.

## Styling

First inspect the repository’s canonical approach:
- component SCSS/CSS;
- global utilities;
- Tailwind;
- CSS custom properties;
- design-system tokens.

Rules:
- reuse existing reset and font pipeline;
- preserve encapsulation unless a global rule is genuinely global;
- add CSS custom properties for repeated measured values;
- avoid deep selectors and brittle DOM coupling;
- avoid `!important` unless overriding an external style is unavoidable and documented;
- do not scatter unexplained magic numbers—name repeated values or tie them to the visual spec;
- use container/query or media-query patterns already present in the repo.

Exact measured values are acceptable when fidelity requires them. “Use tokens” does not mean rounding every value to an inaccurate spacing scale.

## Images

Use Angular asset conventions already configured.

Preserve:
- intrinsic dimensions when known;
- `width` and `height` attributes where practical;
- responsive `srcset`/`sizes` when required;
- `object-fit` and `object-position`;
- eager/lazy loading behavior needed for visual stability.

For tests, wait for in-scope images to finish loading before capture.

## Icons

Prefer the project’s icon source when it contains the correct glyph.

Match:
- viewport box;
- rendered dimensions;
- fill/stroke behavior;
- stroke width;
- optical alignment.

Do not substitute a loosely similar icon when the mismatch is visible.

## Responsive implementation

Derive breakpoints from observed transformations, then implement them using the repository’s breakpoint conventions.

Verify:
- mobile navigation is a real state, not scaled desktop;
- DOM order remains accessible;
- desktop-only and mobile-only elements are intentional;
- carousels/rails preserve expected clipping and item widths;
- no horizontal page overflow is introduced.

## Angular testing

Functional:
- use the repository’s unit/component testing stack;
- test state logic and critical component behavior;
- avoid unit tests that assert incidental CSS class names.

Browser:
- use Playwright for user-visible flows;
- use user-facing locators for interactions;
- use dedicated stable measurement selectors only where visual audit tooling requires corresponding regions;
- do not expose test-only selectors as the primary accessibility contract.

## Completion checks

At minimum run the repository’s:
- build/type check;
- lint;
- relevant unit tests;
- visual/browser tests.

Inspect production build output if development-only styles, hydration, SSR, or asset URLs may render differently.
