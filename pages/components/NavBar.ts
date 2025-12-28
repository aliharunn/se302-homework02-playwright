
import { Page, Locator, expect } from '@playwright/test';

export class NavBar {
  readonly page: Page;
  readonly nav: Locator;

  readonly sweetsLink: Locator;
  readonly aboutLink: Locator;
  readonly loginLink: Locator;
  readonly basketLink: Locator;

  constructor(page: Page) {
    this.page = page;

    // Scope everything to the navigation region
    this.nav = page.getByRole('navigation');

    this.sweetsLink = this.nav.getByRole('link', { name: 'Sweets', exact: true });
    this.aboutLink  = this.nav.getByRole('link', { name: 'About', exact: true });
    this.loginLink  = this.nav.getByRole('link', { name: 'Login', exact: true });
    this.basketLink = this.nav.getByRole('link', { name: /basket/i });
  }

  async goToSweets() {
    await this.sweetsLink.click();
    await expect(this.page).toHaveURL(/\/sweets/);
  }

  async goToAbout() {
    await this.aboutLink.click();
    await expect(this.page).toHaveURL(/\/about/);
  }

  async goToLogin() {
    await this.loginLink.click();
    await expect(this.page).toHaveURL(/\/login/);
  }

  async goToBasket() {
    await this.basketLink.click();
    await expect(this.page).toHaveURL(/\/basket/);
  }
}
