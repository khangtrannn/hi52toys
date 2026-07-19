import { devices, expect, Page, test } from '@playwright/test';

const FIXTURE_PATH = '/pattern/checkout';

async function gotoCheckout(page: Page): Promise<void> {
  await page.goto(FIXTURE_PATH);
  await page.waitForLoadState('networkidle');
}

async function fillRequiredDelivery(page: Page): Promise<void> {
  await page.locator('#firstName').fill('Jane');
  await page.locator('#lastName').fill('Doe');
  await page.locator('#address').fill('123 Main St');
  await page.locator('#city').fill('Springfield');
}

test.describe('Checkout', () => {
  test('renders the deterministic fixture matching the screenshot data', async ({ page }) => {
    await gotoCheckout(page);

    await expect(page.locator('.checkout-product-row__name')).toHaveText([
      '🎁 POUKA LIMITED EDITION CANVAS TOTE BAG (100% off)',
      'NOOK & MINIONS PLUSH FIGURE - WIZARD MINION ED',
      'NOOK & MINIONS PLUSH FIGURE - PIRATE MINION CARL',
      'BOB & TIM – BEST BUDDIES FOREVER VINYL PLUSH KEYCHAIN BLIND BOX',
      'GHODY - REFLECTIVE CHARM - TRAFFIC LIGHT',
    ]);
    await expect(page.locator('.checkout-product-row__badge')).toHaveText([
      '1',
      '1',
      '1',
      '1',
      '1',
    ]);
    await expect(page.locator('.checkout-product-row__price')).toHaveText([
      'FREE',
      '₫800,000',
      '₫800,000',
      '₫400,000',
      '₫250,000',
    ]);
    await expect(page.locator('.price-summary__row--total dd')).toContainText('₫2,250,000');
    await expect(page.locator('.price-summary__row--total dd')).toContainText('VND');
  });

  test('product quantity and price render correctly and subtotal is calculated from them', async ({
    page,
  }) => {
    await gotoCheckout(page);

    await expect(page.locator('.price-summary__row').first()).toContainText('Subtotal');
    await expect(page.locator('.price-summary__row').first()).toContainText('₫2,250,000');
    await expect(page.locator('.price-summary__row').first()).toContainText('5 items');
  });

  test('payment section renders the card panel with the billing address form shown', async ({
    page,
  }) => {
    await gotoCheckout(page);

    await expect(page.getByRole('heading', { name: 'Payment' })).toBeVisible();
    await expect(page.getByText('All transactions are secure and encrypted.')).toBeVisible();
    await expect(page.locator('.payment-form__radio')).toBeChecked();
    await expect(page.locator('.payment-form__brand')).toHaveCount(4);

    for (const placeholder of [
      'Card number',
      'Expiration date (MM / YY)',
      'Security code',
      'Name on card',
    ]) {
      await expect(page.getByPlaceholder(placeholder)).toBeVisible();
    }

    await expect(page.locator('.payment-form__checkbox')).not.toBeChecked();
    await expect(page.locator('.payment-form__billing-address')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Billing address' })).toBeVisible();

    await page.locator('.payment-form__checkbox').check();
    await expect(page.locator('.payment-form__billing-address')).toHaveCount(0);
  });

  test('save-my-information block renders above Pay now', async ({ page }) => {
    await gotoCheckout(page);

    await expect(
      page.getByRole('heading', { name: 'Save my information for a faster checkout' }),
    ).toBeVisible();
    await expect(page.getByRole('button', { name: 'Save', exact: true })).toBeVisible();
  });

  test('standard shipping is visible in the default checkout state', async ({ page }) => {
    await gotoCheckout(page);

    await expect(page.locator('.shipping-method')).toBeVisible();
    await expect(page.getByText('Standard (Orders ₫1.500.000 VND and up)')).toBeVisible();
    await expect(page.locator('.price-summary__row--total dd')).toContainText('₫2,250,000');
  });

  test('empty discount code keeps Apply disabled', async ({ page }) => {
    await gotoCheckout(page);

    await expect(page.locator('.discount-form__apply')).toBeDisabled();
  });

  test('entering a code enables Apply', async ({ page }) => {
    await gotoCheckout(page);

    await page.locator('#discount-code').fill('SAVE10');

    await expect(page.locator('.discount-form__apply')).toBeEnabled();
  });

  test('a valid fixture code updates totals', async ({ page }) => {
    await gotoCheckout(page);

    await page.locator('#discount-code').fill('SAVE10');
    await page.locator('.discount-form__apply').click();

    await expect(page.locator('.discount-form__applied')).toContainText('SAVE10');
    await expect(page.locator('.price-summary__row--total dd')).toContainText('₫2,025,000');
  });

  test('an invalid fixture code displays an error and leaves totals unchanged', async ({
    page,
  }) => {
    await gotoCheckout(page);

    await page.locator('#discount-code').fill('BADCODE');
    await page.locator('.discount-form__apply').click();

    await expect(page.locator('.discount-form__error')).toBeVisible();
    await expect(page.locator('.price-summary__row--total dd')).toContainText('₫2,250,000');
  });

  test('removing a discount restores the original total', async ({ page }) => {
    await gotoCheckout(page);

    await page.locator('#discount-code').fill('SAVE10');
    await page.locator('.discount-form__apply').click();
    await expect(page.locator('.price-summary__row--total dd')).toContainText('₫2,025,000');

    await page.locator('.discount-form__remove').click();

    await expect(page.locator('.price-summary__row--total dd')).toContainText('₫2,250,000');
  });

  test('email validation shows an error only after the field is touched', async ({ page }) => {
    await gotoCheckout(page);

    await page.locator('#email').fill('not-an-email');
    await expect(page.locator('.contact-form__error')).toHaveCount(0);

    await page.locator('#email').blur();
    await expect(page.locator('.contact-form__error')).toBeVisible();

    await page.locator('#email').fill('person@example.com');
    await expect(page.locator('.contact-form__error')).toHaveCount(0);
  });

  test('required delivery fields show errors when Pay now is clicked empty', async ({ page }) => {
    await gotoCheckout(page);

    await page.locator('.checkout-actions__pay-now').click();

    await expect(page.locator('.delivery-form__error').first()).toBeVisible();
  });

  test('country selection works', async ({ page }) => {
    await gotoCheckout(page);

    await page.locator('#country').selectOption('Canada');

    await expect(page.locator('#country')).toHaveValue('Canada');
  });

  test('postal code is optional but accepts input', async ({ page }) => {
    await gotoCheckout(page);

    await page.locator('#zip').fill('700000');

    await expect(page.locator('#zip')).toHaveValue('700000');
  });

  test('form controls are keyboard accessible', async ({ page }) => {
    await gotoCheckout(page);

    await page.locator('#email').focus();
    await page.keyboard.type('person@example.com');
    await expect(page.locator('#email')).toHaveValue('person@example.com');

    await page.locator('#firstName').focus();
    await page.keyboard.type('Jane');
    await expect(page.locator('#firstName')).toHaveValue('Jane');
  });

  test('express checkout buttons do not submit or navigate', async ({ page }) => {
    await gotoCheckout(page);

    await page.locator('.express-checkout__button--shop-pay').click();
    await expect(page).toHaveURL(/\/pattern\/checkout$/);
    await expect(page.locator('.express-checkout__notice')).toBeVisible();

    await page.locator('.express-checkout__button--google-pay').click();
    await expect(page).toHaveURL(/\/pattern\/checkout$/);
  });

  test('desktop layout has no horizontal overflow', async ({ page }) => {
    await page.setViewportSize({ width: 2048, height: 1124 });
    await gotoCheckout(page);

    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth).toBeLessThanOrEqual(2048);
  });

  test('mobile layout has no horizontal overflow and shows the collapsed order summary', async ({
    browser,
  }) => {
    const context = await browser.newContext({ ...devices['iPhone 13'] });
    const page = await context.newPage();

    await gotoCheckout(page);

    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const viewportWidth = page.viewportSize()?.width ?? 390;
    expect(scrollWidth).toBeLessThanOrEqual(viewportWidth);

    await expect(page.locator('.order-summary__toggle')).toBeVisible();
    await expect(page.locator('.order-summary__details')).toBeHidden();

    await page.locator('.order-summary__toggle').click();
    await expect(page.locator('.order-summary__details')).toBeVisible();
    await expect(page.locator('.checkout-product-row__name').first()).toBeVisible();

    await context.close();
  });

  test('the production /checkout route seeds the fixture cart when the cart is empty', async ({
    page,
  }) => {
    await page.goto('/checkout');
    await page.waitForLoadState('networkidle');

    await expect(page.locator('.checkout-product-row__name')).toHaveCount(5);
    await expect(page.locator('app-checkout-header')).toBeVisible();
  });

  test('no real payment or order request is sent when paying', async ({ page }) => {
    const requests: string[] = [];
    page.on('request', (request) => {
      const url = request.url();
      if (/checkout|payment|order/i.test(url) && !url.includes('localhost')) {
        requests.push(url);
      }
    });

    await gotoCheckout(page);
    await fillRequiredDelivery(page);
    await page.locator('#email').fill('person@example.com');
    await page.locator('.checkout-actions__pay-now').click();
    await page.waitForTimeout(300);

    expect(requests).toEqual([]);
    await expect(page).toHaveURL(/\/pattern\/checkout$/);
  });
});
