
import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Sweet Shop - navigation', () => {

  test('TC01: Homepage has the correct title', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await expect(page).toHaveTitle(/sweet shop/i);
  });

  test('TC03: Navbar links navigate to correct pages (Sweets, About, Login, Basket)', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    await home.nav.goToSweets();
    await home.nav.goToAbout();
    await home.nav.goToLogin();
    await home.nav.goToBasket();
  });

});
