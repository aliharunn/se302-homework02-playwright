
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SweetsPage } from '../pages/SweetsPage';
import { BasketPage } from '../pages/BasketPage';

test.describe('Sweet Shop - forms', () => {

  
    test('TC08: Login form validation blocks invalid email submit (negative)', async ({ page }) => {
        const login = new LoginPage(page);

        await login.goto();

        // Invalid email format triggers HTML5 email validity (if input type=email)
        await login.fillCredentials('not-an-email', 'anything');
        await login.loginButton.click(); // trigger submit

        // Assert: email input is invalid (more precise than input:invalid)
        await expect(page.locator('input[type="email"]:invalid')).toHaveCount(1);

        // Still on login page
        await expect(page).toHaveURL(/\/login/);
    });

    test('TC09: Basket checkout submits and redirects/confirm (positive - may fail due to site defect)', async ({ page }) => {
        const sweets = new SweetsPage(page);
        const basket = new BasketPage(page);

        await sweets.goto();
        await sweets.expectLoaded();
        await sweets.addFirstSweetToBasket();

        await basket.goto();
        await basket.expectHasAtLeastOneItem();

        await basket.fillCheckoutFormValidData();
        await expect(page.locator('input:invalid')).toHaveCount(0);

        await basket.clickContinueToCheckout();

        // Expected: redirect or confirmation
        await expect(page).not.toHaveURL(/\/basket/, { timeout: 5000 });
    });


});
