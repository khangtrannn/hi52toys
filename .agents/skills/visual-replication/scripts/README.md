# Visual Audit Script

`run-visual-audit.mjs` is an optional deterministic helper used by the skill.

It:
- opens reference and local URLs in the same Chromium process;
- captures the reference twice to measure baseline instability;
- waits for fonts and visible images;
- applies documented stabilization CSS;
- captures local output;
- extracts geometry and selected computed styles for mapped regions;
- records browser/page environment and console/page errors;
- creates reference self-diff and local diff PNGs;
- writes JSON and Markdown reports;
- fails with a non-zero exit code when configured gates fail or the reference baseline exceeds the allowed self-diff.

## Dependencies

Install into the target repository using its existing package manager:

```bash
npm install --save-dev playwright pixelmatch pngjs
npx playwright install chromium
```

Equivalent `pnpm` or `yarn` commands are fine.

Do not add dependencies without following repository/user approval rules.

## Usage

1. Copy `assets/visual-audit.config.template.mjs` into the target repository.
2. Set reference/local URLs, viewports, states, selectors, and thresholds.
3. Start the local app.
4. Run:

```bash
node /absolute/path/to/visual-replication/scripts/run-visual-audit.mjs \
  ./visual-audit.config.mjs
```

The script intentionally requires explicit case configuration. It does not guess which reference and local elements correspond. Cases normally use `referenceUrl` and `localUrl`; `referenceContent` and `localContent` are also supported for deterministic fixtures or script self-tests.

## Important limitations

- Pixel comparison does not explain causality; use geometry and inspection evidence.
- Different OS/font/browser environments can create noise.
- Full-page screenshots with different heights are normalized onto white canvases, so height differences remain visible in the diff.
- The script blocks service workers by default for repeatability. Override only when the page requires them.
- The script does not bypass access controls or anti-bot protections.
