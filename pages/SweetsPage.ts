
import { Page, Locator, expect } from '@playwright/test';

export class SweetsPage {
  readonly page: Page;
  readonly heading: Locator;

  // "Add to Basket" is an <a> link with class addItem
  readonly addToBasketLinks: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: /browse sweets/i });

    // Robust: prefer user-facing text, but also supported by class
    this.addToBasketLinks = page.getByRole('link', { name: /add to basket/i })
      .or(page.locator('a.addItem'));
  }

  async goto() {
    await this.page.goto('/sweets');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/\/sweets/);
    await expect(this.heading).toBeVisible();
  }

  async expectProductsVisible() {
    await expect(this.addToBasketLinks.first()).toBeVisible();
    const count = await this.addToBasketLinks.count();
    expect(count).toBeGreaterThan(0);
  }

  async addFirstSweetToBasket() {
    await this.addToBasketLinks.first().click();
  }
}
