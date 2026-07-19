#!/usr/bin/env node

import fs from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';

const args = process.argv.slice(2);
const configArg = args[0];

if (!configArg || args.includes('--help') || args.includes('-h')) {
  console.log('Usage: node run-visual-audit.mjs <config.mjs>');
  process.exit(configArg ? 0 : 2);
}

const configPath = path.resolve(configArg);
const configModule = await import(`${pathToFileURL(configPath).href}?t=${Date.now()}`);
const config = configModule.default;

if (!config?.cases?.length) {
  throw new Error('Config must export a non-empty cases array.');
}

const outputRoot = path.resolve(config.outputDir ?? 'artifacts/visual-replication/audit');
await fs.mkdir(outputRoot, { recursive: true });

const browser = await chromium.launch({
  headless: config.launch?.headless ?? true,
  ...config.launch,
});

const comparison = {
  pixelThreshold: config.comparison?.pixelThreshold ?? 0.2,
  includeAA: config.comparison?.includeAA ?? false,
  maxDiffPixelRatio: config.comparison?.maxDiffPixelRatio ?? 0,
  maxDiffPixels: config.comparison?.maxDiffPixels ?? null,
  noiseMultiplier: config.comparison?.noiseMultiplier ?? 3,
  geometryTolerancePx: config.comparison?.geometryTolerancePx ?? 2,
  maxBaselineNoiseRatio: config.comparison?.maxBaselineNoiseRatio ?? 0.001,
};

const reports = [];
let failed = false;

try {
  for (const testCase of config.cases) {
    validateCase(testCase);
    const caseDir = path.join(outputRoot, sanitize(testCase.name));
    await fs.mkdir(caseDir, { recursive: true });

    const reference1 = await captureTarget({
      browser,
      config,
      testCase,
      target: 'reference',
      outputPath: path.join(caseDir, 'reference-pass-1.png'),
    });

    const reference2 = await captureTarget({
      browser,
      config,
      testCase,
      target: 'reference',
      outputPath: path.join(caseDir, 'reference-pass-2.png'),
    });

    const actual = await captureTarget({
      browser,
      config,
      testCase,
      target: 'local',
      outputPath: path.join(caseDir, 'actual.png'),
    });

    await fs.writeFile(
      path.join(caseDir, 'reference-metrics.json'),
      JSON.stringify(reference2.metrics, null, 2),
    );
    await fs.writeFile(
      path.join(caseDir, 'actual-metrics.json'),
      JSON.stringify(actual.metrics, null, 2),
    );
    await fs.writeFile(
      path.join(caseDir, 'environment.json'),
      JSON.stringify(
        {
          case: testCase.name,
          reference: reference2.environment,
          local: actual.environment,
          config: {
            viewport: testCase.viewport,
            screen: testCase.screen ?? testCase.viewport,
            comparison,
            hidden: testCase.hide ?? {},
          },
        },
        null,
        2,
      ),
    );

    const noise = await comparePngFiles(
      reference1.outputPath,
      reference2.outputPath,
      path.join(caseDir, 'reference-self-diff.png'),
      comparison,
    );

    const localDiff = await comparePngFiles(
      reference2.outputPath,
      actual.outputPath,
      path.join(caseDir, 'diff.png'),
      comparison,
    );

    const geometry = compareGeometry(
      reference2.metrics.regions,
      actual.metrics.regions,
      comparison.geometryTolerancePx,
    );

    const noiseAllowance = noise.diffRatio * comparison.noiseMultiplier;
    const allowedRatio = Math.max(
      comparison.maxDiffPixelRatio,
      Number.isFinite(noiseAllowance) ? noiseAllowance : 0,
    );
    const baselinePass = noise.diffRatio <= comparison.maxBaselineNoiseRatio;
    const ratioPass = localDiff.diffRatio <= allowedRatio;
    const pixelsPass =
      comparison.maxDiffPixels == null ||
      localDiff.diffPixels <= comparison.maxDiffPixels;
    const geometryPass = geometry.every((item) => item.pass);
    const pass = baselinePass && ratioPass && pixelsPass && geometryPass;

    failed ||= !pass;

    const report = {
      name: testCase.name,
      pass,
      baselineNoise: noise,
      localDiff,
      allowed: {
        maxDiffPixelRatio: allowedRatio,
        configuredMaxDiffPixelRatio: comparison.maxDiffPixelRatio,
        maxDiffPixels: comparison.maxDiffPixels,
        geometryTolerancePx: comparison.geometryTolerancePx,
        noiseMultiplier: comparison.noiseMultiplier,
        maxBaselineNoiseRatio: comparison.maxBaselineNoiseRatio,
      },
      geometry,
      artifacts: {
        directory: caseDir,
        referencePass1: reference1.outputPath,
        referencePass2: reference2.outputPath,
        referenceSelfDiff: path.join(caseDir, 'reference-self-diff.png'),
        actual: actual.outputPath,
        diff: path.join(caseDir, 'diff.png'),
      },
    };

    reports.push(report);
    await fs.writeFile(path.join(caseDir, 'report.json'), JSON.stringify(report, null, 2));
    await fs.writeFile(path.join(caseDir, 'report.md'), renderCaseMarkdown(report));

    console.log(
      `${pass ? 'PASS' : 'FAIL'} ${testCase.name}: ` +
        `noise=${formatPercent(noise.diffRatio)}${baselinePass ? '' : ' (UNSTABLE)'}, ` +
        `diff=${formatPercent(localDiff.diffRatio)}, ` +
        `allowed=${formatPercent(allowedRatio)}, ` +
        `maxGeometryDelta=${geometryMaxDelta(geometry).toFixed(2)}px`,
    );
  }
} finally {
  await browser.close();
}

const summary = {
  generatedAt: new Date().toISOString(),
  pass: !failed,
  outputRoot,
  reports,
};
await fs.writeFile(path.join(outputRoot, 'summary.json'), JSON.stringify(summary, null, 2));
await fs.writeFile(path.join(outputRoot, 'summary.md'), renderSummaryMarkdown(summary));

process.exitCode = failed ? 1 : 0;

function validateCase(testCase) {
  for (const key of ['name', 'viewport']) {
    if (!testCase[key]) throw new Error(`Visual case is missing "${key}".`);
  }
  if (!testCase.referenceUrl && !testCase.referenceContent) {
    throw new Error('Visual case needs referenceUrl or referenceContent.');
  }
  if (!testCase.localUrl && !testCase.localContent) {
    throw new Error('Visual case needs localUrl or localContent.');
  }
}

async function captureTarget({ browser, config, testCase, target, outputPath }) {
  const isReference = target === 'reference';
  const url = isReference ? testCase.referenceUrl : testCase.localUrl;
  const content = isReference ? testCase.referenceContent : testCase.localContent;
  const readySelector = isReference
    ? testCase.ready?.referenceSelector
    : testCase.ready?.localSelector;
  const screenshotSelector = isReference
    ? testCase.screenshot?.referenceSelector
    : testCase.screenshot?.localSelector;
  const hideSelectors = isReference
    ? testCase.hide?.referenceSelectors ?? []
    : testCase.hide?.localSelectors ?? [];
  const prepare = isReference ? testCase.prepareReference : testCase.prepareLocal;

  const defaults = config.defaults ?? {};
  const context = await browser.newContext({
    viewport: testCase.viewport,
    screen: testCase.screen ?? testCase.viewport,
    deviceScaleFactor: defaults.deviceScaleFactor ?? 1,
    locale: defaults.locale ?? 'en-US',
    timezoneId: defaults.timezoneId ?? 'UTC',
    colorScheme: defaults.colorScheme ?? 'light',
    reducedMotion: defaults.reducedMotion ?? 'reduce',
    serviceWorkers: defaults.serviceWorkers ?? 'block',
  });

  const page = await context.newPage();
  const diagnostics = { consoleErrors: [], pageErrors: [] };
  page.on('console', (message) => {
    if (message.type() === 'error') diagnostics.consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => diagnostics.pageErrors.push(error.message));

  try {
    if (defaults.fixedTime) {
      await page.clock.setFixedTime(new Date(defaults.fixedTime));
    }

    if (content != null) {
      await page.setContent(content, {
        waitUntil: 'domcontentloaded',
        timeout: testCase.ready?.timeoutMs ?? 30_000,
      });
    } else {
      await page.goto(url, {
        waitUntil: 'domcontentloaded',
        timeout: testCase.ready?.timeoutMs ?? 30_000,
      });
    }

    if (typeof prepare === 'function') {
      await prepare(page);
    }

    if (readySelector) {
      await page.locator(readySelector).first().waitFor({
        state: 'visible',
        timeout: testCase.ready?.timeoutMs ?? 30_000,
      });
    }

    const stabilizationCss = [
      config.stabilityCss ?? '',
      hideSelectors
        .map((selector) => `${selector} { visibility: hidden !important; }`)
        .join('\n'),
    ].join('\n');

    if (stabilizationCss.trim()) {
      await page.addStyleTag({ content: stabilizationCss });
    }

    await waitForRendering(page, testCase.ready?.timeoutMs ?? 30_000);

    const screenshotOptions = {
      path: outputPath,
      animations: 'disabled',
      caret: 'hide',
      scale: 'css',
      style: stabilizationCss || undefined,
    };

    if (screenshotSelector) {
      await page.locator(screenshotSelector).first().screenshot(screenshotOptions);
    } else {
      await page.screenshot({
        ...screenshotOptions,
        fullPage: testCase.screenshot?.fullPage ?? false,
      });
    }

    const metrics = await extractMetrics(page, testCase.regions ?? [], isReference);
    const pageEnvironment = await page.evaluate(() => ({
      url: location.href,
      userAgent: navigator.userAgent,
      language: navigator.language,
      languages: navigator.languages,
      devicePixelRatio: window.devicePixelRatio,
      viewport: { width: innerWidth, height: innerHeight },
      screen: { width: screen.width, height: screen.height },
      colorSchemeDark: matchMedia('(prefers-color-scheme: dark)').matches,
      reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
      fontStatus: document.fonts?.status ?? 'unsupported',
      title: document.title,
    }));

    const environment = {
      ...pageEnvironment,
      browserVersion: browser.version(),
      diagnostics,
    };

    return { outputPath, metrics, environment };
  } finally {
    await context.close();
  }
}

async function waitForRendering(page, timeoutMs) {
  await page.evaluate(async (timeout) => {
    const deadline = Date.now() + timeout;

    if (document.fonts?.ready) {
      await Promise.race([
        document.fonts.ready,
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error('Timed out waiting for fonts.')), timeout),
        ),
      ]);
    }

    const visibleImages = [...document.images].filter((image) => {
      const rect = image.getBoundingClientRect();
      const style = getComputedStyle(image);
      return (
        rect.width > 0 &&
        rect.height > 0 &&
        style.visibility !== 'hidden' &&
        style.display !== 'none'
      );
    });

    await Promise.all(
      visibleImages.map(
        (image) =>
          new Promise((resolve, reject) => {
            if (image.complete) {
              if (image.naturalWidth > 0) resolve();
              else reject(new Error(`Image failed to load: ${image.currentSrc || image.src}`));
              return;
            }
            image.addEventListener('load', resolve, { once: true });
            image.addEventListener(
              'error',
              () => reject(new Error(`Image failed to load: ${image.currentSrc || image.src}`)),
              { once: true },
            );
          }),
      ),
    );

    while (Date.now() < deadline) {
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      );
      return;
    }
  }, timeoutMs);
}

async function extractMetrics(page, regions, isReference) {
  const result = { regions: {} };

  for (const region of regions) {
    const selector = isReference
      ? region.referenceSelector
      : region.localSelector;
    if (!selector) continue;

    const locator = page.locator(selector).first();
    const count = await locator.count();

    if (!count) {
      result.regions[region.name] = {
        found: false,
        selector,
      };
      continue;
    }

    result.regions[region.name] = await locator.evaluate((element, selectorValue) => {
      const rect = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      const pick = [
        'display',
        'position',
        'boxSizing',
        'width',
        'height',
        'minWidth',
        'maxWidth',
        'minHeight',
        'maxHeight',
        'marginTop',
        'marginRight',
        'marginBottom',
        'marginLeft',
        'paddingTop',
        'paddingRight',
        'paddingBottom',
        'paddingLeft',
        'borderTopWidth',
        'borderRightWidth',
        'borderBottomWidth',
        'borderLeftWidth',
        'borderRadius',
        'gap',
        'rowGap',
        'columnGap',
        'gridTemplateColumns',
        'gridTemplateRows',
        'alignItems',
        'justifyContent',
        'overflowX',
        'overflowY',
        'fontFamily',
        'fontSize',
        'fontWeight',
        'lineHeight',
        'letterSpacing',
        'textAlign',
        'color',
        'backgroundColor',
        'boxShadow',
        'opacity',
        'objectFit',
        'objectPosition',
        'transform',
        'zIndex',
      ];
      const styles = {};
      for (const key of pick) styles[key] = style[key];

      return {
        found: true,
        selector: selectorValue,
        tagName: element.tagName.toLowerCase(),
        rect: {
          x: rect.x,
          y: rect.y,
          top: rect.top,
          right: rect.right,
          bottom: rect.bottom,
          left: rect.left,
          width: rect.width,
          height: rect.height,
        },
        scroll: {
          width: element.scrollWidth,
          height: element.scrollHeight,
        },
        styles,
        text: (element.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 500),
      };
    }, selector);
  }

  return result;
}

async function comparePngFiles(expectedPath, actualPath, diffPath, options) {
  const expected = PNG.sync.read(await fs.readFile(expectedPath));
  const actual = PNG.sync.read(await fs.readFile(actualPath));
  const width = Math.max(expected.width, actual.width);
  const height = Math.max(expected.height, actual.height);
  const normalizedExpected = normalizePng(expected, width, height);
  const normalizedActual = normalizePng(actual, width, height);
  const diff = new PNG({ width, height });

  const diffPixels = pixelmatch(
    normalizedExpected.data,
    normalizedActual.data,
    diff.data,
    width,
    height,
    {
      threshold: options.pixelThreshold,
      includeAA: options.includeAA,
    },
  );

  await fs.writeFile(diffPath, PNG.sync.write(diff));

  return {
    diffPixels,
    totalPixels: width * height,
    diffRatio: diffPixels / (width * height),
    expectedSize: { width: expected.width, height: expected.height },
    actualSize: { width: actual.width, height: actual.height },
    normalizedSize: { width, height },
  };
}

function normalizePng(source, width, height) {
  if (source.width === width && source.height === height) return source;

  const target = new PNG({ width, height });
  for (let i = 0; i < target.data.length; i += 4) {
    target.data[i] = 255;
    target.data[i + 1] = 255;
    target.data[i + 2] = 255;
    target.data[i + 3] = 255;
  }
  PNG.bitblt(source, target, 0, 0, source.width, source.height, 0, 0);
  return target;
}

function compareGeometry(referenceRegions, localRegions, tolerancePx) {
  const names = [...new Set([
    ...Object.keys(referenceRegions ?? {}),
    ...Object.keys(localRegions ?? {}),
  ])];

  return names.map((name) => {
    const reference = referenceRegions?.[name];
    const local = localRegions?.[name];

    if (!reference?.found || !local?.found) {
      return {
        name,
        pass: false,
        reason: !reference?.found
          ? 'Reference region not found.'
          : 'Local region not found.',
      };
    }

    const deltas = {};
    for (const key of ['x', 'y', 'width', 'height']) {
      deltas[key] = local.rect[key] - reference.rect[key];
    }
    const maxAbsDelta = Math.max(...Object.values(deltas).map(Math.abs));

    return {
      name,
      pass: maxAbsDelta <= tolerancePx,
      tolerancePx,
      deltas,
      maxAbsDelta,
      referenceRect: reference.rect,
      localRect: local.rect,
    };
  });
}

function geometryMaxDelta(geometry) {
  const values = geometry
    .map((item) => item.maxAbsDelta)
    .filter((value) => Number.isFinite(value));
  return values.length ? Math.max(...values) : Infinity;
}

function renderCaseMarkdown(report) {
  const geometryRows = report.geometry
    .map((item) =>
      `| ${item.name} | ${item.pass ? 'PASS' : 'FAIL'} | ` +
      `${Number.isFinite(item.maxAbsDelta) ? item.maxAbsDelta.toFixed(2) : 'n/a'} | ` +
      `${item.reason ?? ''} |`,
    )
    .join('\n');

  return `# Visual Audit: ${report.name}

- Result: **${report.pass ? 'PASS' : 'FAIL'}**
- Baseline noise: ${formatPercent(report.baselineNoise.diffRatio)} (maximum ${formatPercent(report.allowed.maxBaselineNoiseRatio)})
- Local diff: ${formatPercent(report.localDiff.diffRatio)}
- Allowed diff: ${formatPercent(report.allowed.maxDiffPixelRatio)}
- Differing pixels: ${report.localDiff.diffPixels}
- Geometry tolerance: ${report.allowed.geometryTolerancePx}px

## Geometry

| Region | Gate | Max absolute delta (px) | Notes |
|---|---|---:|---|
${geometryRows || '| No regions configured | n/a | n/a | Pixel-only audit |'}

## Artifacts

- Reference pass 1: \`${report.artifacts.referencePass1}\`
- Reference pass 2: \`${report.artifacts.referencePass2}\`
- Reference self-diff: \`${report.artifacts.referenceSelfDiff}\`
- Actual: \`${report.artifacts.actual}\`
- Diff: \`${report.artifacts.diff}\`
`;
}

function renderSummaryMarkdown(summary) {
  const rows = summary.reports
    .map(
      (report) =>
        `| ${report.name} | ${report.pass ? 'PASS' : 'FAIL'} | ` +
        `${formatPercent(report.baselineNoise.diffRatio)} | ` +
        `${formatPercent(report.localDiff.diffRatio)} | ` +
        `${formatPercent(report.allowed.maxDiffPixelRatio)} | ` +
        `${geometryMaxDelta(report.geometry).toFixed(2)} |`,
    )
    .join('\n');

  return `# Visual Audit Summary

- Generated: ${summary.generatedAt}
- Result: **${summary.pass ? 'PASS' : 'FAIL'}**

| Case | Gate | Baseline noise | Actual diff | Allowed diff | Max geometry delta (px) |
|---|---|---:|---:|---:|---:|
${rows}
`;
}

function sanitize(value) {
  return value.toLowerCase().replace(/[^a-z0-9._-]+/g, '-').replace(/^-|-$/g, '');
}

function formatPercent(value) {
  return `${(value * 100).toFixed(4)}%`;
}
