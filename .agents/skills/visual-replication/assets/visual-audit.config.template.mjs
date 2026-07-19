/* Visual audit configuration. Copy and adapt inside the target repository. */
export default {
  outputDir: 'artifacts/visual-replication/example',
  launch: {
    headless: true,
  },
  defaults: {
    locale: 'en-US',
    timezoneId: 'UTC',
    colorScheme: 'light',
    reducedMotion: 'reduce',
    deviceScaleFactor: 1,
    // Set to null if freezing time breaks the reference.
    fixedTime: null,
  },
  comparison: {
    // Pixelmatch perceived-color threshold. Playwright's default is 0.2.
    pixelThreshold: 0.2,
    includeAA: false,
    maxDiffPixelRatio: 0.005,
    maxDiffPixels: null,
    noiseMultiplier: 3,
    geometryTolerancePx: 2,
    // Treat higher self-diff as an unstable-reference blocker.
    maxBaselineNoiseRatio: 0.001,
  },
  stabilityCss: `
    *,
    *::before,
    *::after {
      animation-duration: 0s !important;
      animation-delay: 0s !important;
      transition-duration: 0s !important;
      transition-delay: 0s !important;
      scroll-behavior: auto !important;
      caret-color: transparent !important;
    }
  `,
  cases: [
    {
      name: 'homepage-desktop-default',
      referenceUrl: 'https://example.com/',
      localUrl: 'http://localhost:4200/',
      viewport: { width: 1440, height: 900 },
      screen: { width: 1440, height: 900 },
      screenshot: {
        fullPage: false,
        // For a region screenshot, set referenceSelector and localSelector.
        referenceSelector: null,
        localSelector: null,
      },
      ready: {
        referenceSelector: 'body',
        localSelector: 'app-root',
        timeoutMs: 30_000,
      },
      // Use only for genuinely volatile, documented content.
      hide: {
        referenceSelectors: [],
        localSelectors: [],
      },
      regions: [
        {
          name: 'header',
          referenceSelector: 'header',
          localSelector: 'app-header',
        },
      ],
      async prepareReference(page) {
        // Example: set locale/currency cookies or open a deterministic state.
      },
      async prepareLocal(page) {
        // Example: seed local storage or open the matching state.
      },
    },
  ],
};
