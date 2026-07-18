# Angular Project Guidelines

- Use the `angular-developer` skill before Angular code changes, scaffolding, routing, forms, DI, styling, testing, or SSR work.
- This workspace uses Angular 22, TypeScript 6, standalone components, SSR, SCSS component styles, Tailwind CSS 4, angular-eslint, and Vitest.
- Analyze the installed Angular version before choosing APIs or patterns. Prefer Angular 22-era APIs, including signals and signal forms for new forms.
- Prefer Angular CLI scaffolding for components, services, directives, pipes, and routes so generated files match local conventions.
- Keep feature code under `projects/storefront/src/app/feature`, layout code under `projects/storefront/src/app/layout`, and shared app wiring in `app.config.ts` and `app.routes.ts`.
- Preserve SSR compatibility. Avoid direct browser globals during render; inject platform-aware services or guard browser-only code.
- Use SCSS files beside components. Keep component styles scoped, accessible, and within the configured style budgets.
- Add or update Vitest specs when behavior changes. Use Angular testing utilities and keep tests close to the component or feature under test.
- Validate Angular changes with `npm run build`. For broader changes, run `npm run lint`, `npm run test`, and `npm run format:check` as relevant.
