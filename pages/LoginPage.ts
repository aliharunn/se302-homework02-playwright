
import { Page, Locator, expect } from '@playwright/test';
import { NavBar } from './components/NavBar';

export class LoginPage {
  readonly page: Page;
  readonly nav: NavBar;

  readonly email: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly heading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nav = new NavBar(page);

    this.heading = page.getByRole('heading', { name: /login/i });
    this.email = page.getByLabel(/email address/i);
    this.password = page.getByLabel(/password/i);
    this.loginButton = page.getByRole('button', { name: /^login$/i });
  }

  async goto() {
    await this.page.goto('/login');
    await expect(this.page).toHaveURL(/\/login/);
    await expect(this.heading).toBeVisible();
  }

  async submitEmpty() {
    await this.loginButton.click();
  }

  async fillCredentials(email: string, password: string) {
    await this.email.fill(email);
    await this.password.fill(password);
  }
}
