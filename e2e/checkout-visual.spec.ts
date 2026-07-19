import { expect, test } from '@playwright/test';

const FIXTURE_PATH = '/pattern/checkout';

test.describe('Checkout visual fixture', () => {
  test('reproduces the screenshot state deterministically at desktop width', async ({ page }) => {
    await page.setViewportSize({ width: 2048, height: 1124 });
    await page.goto(FIXTURE_PATH);
    await page.waitForLoadState('networkidle');

    await expect(page.locator('.checkout-product-row__name')).toHaveText([
      '🎁 POUKA LIMITED EDITION CANVAS TOTE BAG (100% off)',
      'NOOK & MINIONS PLUSH FIGURE - WIZARD MINION ED',
      'NOOK & MINIONS PLUSH FIGURE - PIRATE MINION CARL',
      'BOB & TIM – BEST BUDDIES FOREVER VINYL PLUSH KEYCHAIN BLIND BOX',
      'GHODY - REFLECTIVE CHARM - TRAFFIC LIGHT',
    ]);
    await expect(page.locator('.checkout-product-row__price')).toHaveText([
      'FREE',
      '₫800,000',
      '₫800,000',
      '₫400,000',
      '₫250,000',
    ]);
    await expect(page.locator('.price-summary__row--total dd')).toContainText('₫2,250,000');

    await page.screenshot({
      path: 'artifacts/visual-replication/checkout/evidence/actual-desktop-2048.png',
    });
  });

  test('geometry matches measured reference values at 2048', async ({ page }) => {
    await page.setViewportSize({ width: 2048, height: 1124 });
    await page.goto(FIXTURE_PATH);
    await page.waitForLoadState('networkidle');

    const header = await page.locator('.checkout-header').boundingBox();
    const logo = await page.locator('.checkout-header__logo').boundingBox();
    const badge = await page.locator('.checkout-product-row__badge').first().boundingBox();
    const thumb = await page.locator('.checkout-product-row__media').first().boundingBox();
    const applyButton = await page.locator('.discount-form__apply').boundingBox();

    expect(header?.height).toBeCloseTo(80, 0);
    expect(logo?.width).toBeCloseTo(100, 0);
    expect(logo?.height).toBeCloseTo(39, 0);
    expect(thumb?.width).toBeCloseTo(64, 0);
    expect(thumb?.height).toBeCloseTo(64, 0);
    expect(badge?.width).toBeCloseTo(20, 0);
    expect(badge?.height).toBeCloseTo(20, 0);
    expect(applyButton?.height).toBeCloseTo(49, 0);
  });

  test('reproduces the screenshot state at mobile width without horizontal overflow', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(FIXTURE_PATH);
    await page.waitForLoadState('networkidle');

    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth).toBeLessThanOrEqual(390);

    await expect(page.locator('.order-summary__toggle')).toBeVisible();

    await page.screenshot({
      path: 'artifacts/visual-replication/checkout/evidence/actual-mobile-390.png',
    });
  });

  test('leaves /checkout on its own seeded cart after visiting the fixture route', async ({
    page,
  }) => {
    await page.goto(FIXTURE_PATH);
    await page.waitForLoadState('networkidle');

    await page.goto('/checkout');
    await page.waitForLoadState('networkidle');

    await expect(page.locator('.checkout-product-row__name')).toHaveCount(5);
  });
});
