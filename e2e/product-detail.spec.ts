import { expect, Page, test } from '@playwright/test';

const PDP_PATH = '/products/disney-princess-pony-pals-series-plush-keychain';

async function gotoProduct(page: Page): Promise<void> {
  await page.goto(PDP_PATH);
  await page.waitForLoadState('networkidle');
}

test.describe('Product detail page', () => {
  test('renders the expected product', async ({ page }) => {
    await gotoProduct(page);

    await expect(page.getByTestId('product-title')).toHaveText(
      'DISNEY PRINCESS PONY PALS SERIES PLUSH KEYCHAIN',
    );
    await expect(page.getByTestId('product-badge')).toHaveText('BEST SELLER');
    await expect(page.getByTestId('product-price')).toContainText('$24.00');
  });

  test('the correct variant is selected initially', async ({ page }) => {
    await gotoProduct(page);

    await expect(page.getByTestId('variant-option-single-box')).toHaveAttribute(
      'aria-checked',
      'true',
    );
    await expect(page.getByTestId('variant-option-whole-set')).toHaveAttribute(
      'aria-checked',
      'false',
    );
  });

  test('selecting another variant updates its selected state and the price', async ({ page }) => {
    await gotoProduct(page);

    await page.getByTestId('variant-option-whole-set').click();

    await expect(page.getByTestId('variant-option-whole-set')).toHaveAttribute(
      'aria-checked',
      'true',
    );
    await expect(page.getByTestId('variant-option-single-box')).toHaveAttribute(
      'aria-checked',
      'false',
    );
    await expect(page.getByTestId('product-price')).toContainText('$144.00');
  });

  test('clicking a thumbnail changes the main image and active thumbnail', async ({ page }) => {
    await gotoProduct(page);

    const mainImage = page.locator('[data-testid="product-main-image"] img');
    const initialSrc = await mainImage.getAttribute('src');

    const thumbnails = page.locator('.product-thumbnail-list__button');
    await thumbnails.nth(1).click();

    await expect(mainImage).not.toHaveAttribute('src', initialSrc ?? '');
    await expect(thumbnails.nth(1)).toHaveAttribute('aria-current', 'true');
    await expect(thumbnails.nth(0)).not.toHaveAttribute('aria-current', 'true');
  });

  test('quantity increments, decrements, and never falls below 1', async ({ page }) => {
    await gotoProduct(page);

    const value = page.locator('[data-testid="quantity-selector"] .quantity-control__value');
    const [decrease, increase] = await page
      .locator('[data-testid="quantity-selector"] .quantity-control__button')
      .all();

    await expect(value).toHaveText('1');
    await expect(decrease).toBeDisabled();

    await increase.click();
    await expect(value).toHaveText('2');
    await expect(decrease).toBeEnabled();

    await decrease.click();
    await expect(value).toHaveText('1');
    await expect(decrease).toBeDisabled();
  });

  test('wishlist button toggles local state', async ({ page }) => {
    await gotoProduct(page);

    const button = page.getByTestId('wishlist-button');
    await expect(button).toHaveAttribute('aria-pressed', 'false');

    await button.click();
    await expect(button).toHaveAttribute('aria-pressed', 'true');

    await button.click();
    await expect(button).toHaveAttribute('aria-pressed', 'false');
  });

  test('Add to Cart uses the selected variant and quantity', async ({ page }) => {
    await gotoProduct(page);

    await page.getByTestId('variant-option-whole-set').click();
    await page
      .locator('[data-testid="quantity-selector"] .quantity-control__button')
      .nth(1)
      .click();

    await page.getByTestId('add-to-cart-button').click();

    await expect(page.locator('#cart-drawer')).toHaveClass(/cart-drawer--open/);
    await expect(page.locator('.cart-item__variant')).toHaveText('Whole Set');
    await expect(page.locator('.cart-item .quantity-control__value')).toHaveText('2');
  });

  test('Checkout adds the current line and navigates to /checkout', async ({ page }) => {
    await gotoProduct(page);

    await page.getByTestId('checkout-button').click();

    await expect(page).toHaveURL(/\/checkout$/);
  });

  test('controls are keyboard accessible', async ({ page }) => {
    await gotoProduct(page);

    await page.getByTestId('variant-option-single-box').focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByTestId('variant-option-whole-set')).toBeFocused();
    await expect(page.getByTestId('variant-option-whole-set')).toHaveAttribute(
      'aria-checked',
      'true',
    );

    await page.getByTestId('add-to-cart-button').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#cart-drawer')).toHaveClass(/cart-drawer--open/);
  });

  test('does not render "You May Also Like" or content below the primary actions', async ({
    page,
  }) => {
    await gotoProduct(page);

    await expect(page.getByText('You May Also Like')).toHaveCount(0);
  });

  for (const viewport of [
    { width: 1440, height: 900, name: 'desktop-1440' },
    { width: 1024, height: 1200, name: 'tablet-1024' },
    { width: 768, height: 1400, name: 'tablet-768' },
    { width: 390, height: 1400, name: 'mobile-390' },
  ]) {
    test(`renders without horizontal overflow at ${viewport.name}`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await gotoProduct(page);

      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(scrollWidth).toBeLessThanOrEqual(viewport.width);

      await expect(page.getByTestId('product-title')).toBeVisible();
      await expect(page.getByTestId('checkout-button')).toBeVisible();
    });
  }
});
