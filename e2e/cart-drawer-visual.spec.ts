import { expect, test } from '@playwright/test';

const FIXTURE_PATH = '/pattern/cart-drawer';

test.describe('Cart drawer visual fixture', () => {
  test('reproduces the screenshot state deterministically at desktop width', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(FIXTURE_PATH);
    await page.waitForLoadState('networkidle');

    await expect(page.locator('.cart-item')).toHaveCount(4);
    await expect(page.locator('#cart-drawer-title')).toHaveText('Cart (4)');
    await expect(page.locator('.cart-drawer__total-value')).toHaveText('$142.00');

    const names = await page.locator('.cart-item__name').allTextContents();
    expect(names.map((n) => n.trim())).toEqual([
      '🎁 POUKA LIMITED EDITION CANVAS TOTE BAG (100% off)',
      'GHODY - BEHOLD MY CAT',
      'DISNEY PRINCESS PONY PALS SERIES PLUSH KEYCHAIN',
      'MINIONS & MONSTERS - ACTION! SERIES FRIDGE MAGNET',
    ]);

    const prices = await page.locator('.cart-item__price').allTextContents();
    expect(prices).toEqual(['$0.00', '$54.00', '$24.00', '$64.00']);

    await page.locator('#cart-drawer').screenshot({
      path: 'artifacts/visual-replication/cart-drawer/actual-desktop-1440.png',
    });
  });

  test('drawer geometry matches measured reference values at 1440', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(FIXTURE_PATH);
    await page.waitForLoadState('networkidle');

    const drawer = await page.locator('#cart-drawer').boundingBox();
    const header = await page.locator('.cart-drawer__header').boundingBox();
    const close = await page.locator('.cart-drawer__close').boundingBox();
    const firstImage = await page.locator('.cart-item__media').first().boundingBox();
    const checkout = await page.locator('.cart-drawer__checkout').boundingBox();

    expect(drawer?.x).toBeCloseTo(840, 0);
    expect(drawer?.width).toBeCloseTo(600, 0);
    expect(header?.height).toBeCloseTo(69, 0);
    expect(close?.width).toBeCloseTo(28, 0);
    expect(close?.height).toBeCloseTo(28, 0);
    expect(firstImage?.width).toBeCloseTo(88, 0);
    expect(firstImage?.height).toBeCloseTo(88, 0);
    expect(checkout?.height).toBeCloseTo(42, 0);
  });

  test('reproduces the screenshot state at mobile width without horizontal overflow', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(FIXTURE_PATH);
    await page.waitForLoadState('networkidle');

    await expect(page.locator('.cart-item')).toHaveCount(4);

    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth).toBeLessThanOrEqual(390);

    await page.locator('#cart-drawer').screenshot({
      path: 'artifacts/visual-replication/cart-drawer/actual-mobile-390.png',
    });
  });

  test('does not touch the production cart', async ({ page }) => {
    await page.goto(FIXTURE_PATH);
    await page.waitForLoadState('networkidle');

    await page.goto('/collections/all');
    await page.waitForLoadState('networkidle');

    const productionCount = await page.evaluate(() => {
      const el = document.querySelector('[aria-label="Cart"]');
      return el?.getAttribute('aria-expanded');
    });

    expect(productionCount).not.toBe('true');
  });
});
