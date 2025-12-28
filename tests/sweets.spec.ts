
import { test, expect } from '@playwright/test';
import { SweetsPage } from '../pages/SweetsPage';
import { BasketPage } from '../pages/BasketPage';

test.describe('Sweet Shop - sweets and basket', () => {

  test('TC04: Sweets page displays products and Add to Basket buttons', async ({ page }) => {
    const sweets = new SweetsPage(page);

    await sweets.goto();
    await sweets.expectLoaded();

    // Locator assertion: at least 1 Add to Basket button is visible
    await sweets.expectProductsVisible();
  });

  test('TC05: Add item to basket (positive)', async ({ page }) => {
    const sweets = new SweetsPage(page);
    const basket = new BasketPage(page);

    await sweets.goto();
    await sweets.expectLoaded();

    // Button interaction
    await sweets.addFirstSweetToBasket();
    
    await expect(page.getByRole('navigation').getByRole('link', { name: /basket/i }))
    .toContainText(/1/);

    // Go to basket and confirm something is there
    await basket.goto();
    await basket.expectHasAtLeastOneItem();

    // URL assertion included inside basket.goto()
    await expect(page).toHaveURL(/\/basket/);
  });

});
