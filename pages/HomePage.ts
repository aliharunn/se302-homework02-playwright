
import { Page, Locator } from '@playwright/test';
import { NavBar } from './components/NavBar';

export class HomePage {
  readonly page: Page;
  readonly nav: NavBar;
  readonly browseSweetsLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nav = new NavBar(page);
    this.browseSweetsLink = page.getByRole('link', { name: /browse sweets/i });
  }

  async goto() {
    await this.page.goto('/');
  }

  async clickBrowseSweets() {
    await this.browseSweetsLink.click();
  }
}
