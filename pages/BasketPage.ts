
import { Page, Locator, expect } from '@playwright/test';
import { NavBar } from './components/NavBar';

export class BasketPage {
  readonly page: Page;
  readonly nav: NavBar;

  // Headings / sections
  readonly heading: Locator;

  // Basket content
  readonly basketItemsPanel: Locator;
  readonly deleteItemLink: Locator;
  readonly emptyBasketLink: Locator;

  // Delivery options
  readonly collectRadio: Locator;
  readonly standardShippingRadio: Locator;

  // Promo
  readonly promoCodeInput: Locator;
  readonly redeemButton: Locator;

  // Checkout form fields (Billing address)
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly email: Locator;
  readonly address1: Locator;
  readonly address2: Locator;
  readonly country: Locator;
  readonly city: Locator;
  readonly zip: Locator;

  // Payment fields
  readonly nameOnCard: Locator;
  readonly cardNumber: Locator;
  readonly expiration: Locator;
  readonly cvv: Locator;

  // Submit
  readonly continueToCheckoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nav = new NavBar(page);

    this.heading = page.getByRole('heading', { name: 'Your Basket', exact: true, level: 1 });

    // Right-side basket summary usually contains "Delete Item"
    this.basketItemsPanel = page.getByText(/your basket/i).locator('..');
    this.deleteItemLink = page.getByRole('link', { name: /delete item/i }).first();
    this.emptyBasketLink = page.getByRole('link', { name: /empty basket/i });

    // Delivery radios
    this.collectRadio = page.getByLabel(/collect/i);
    this.standardShippingRadio = page.getByLabel(/standard shipping/i);

    // Promo code
    this.promoCodeInput = page.getByPlaceholder(/promo code/i);
    this.redeemButton = page.getByRole('button', { name: /redeem/i });

    // Billing address form
    this.firstName = page.getByLabel(/first name/i);
    this.lastName = page.getByLabel(/last name/i);
    this.email = page.getByLabel(/^email$/i);
    this.address1 = page.getByLabel(/^address$/i);
    this.address2 = page.getByLabel(/address 2/i);
    this.country = page.getByLabel(/country/i);
    this.city = page.getByLabel(/city/i);
    this.zip = page.getByLabel(/zip/i);

    // Payment form
    this.nameOnCard = page.getByLabel(/name on card/i);
    this.cardNumber = page.getByLabel(/credit card number/i);
    this.expiration = page.getByLabel(/expiration/i);
    this.cvv = page.getByLabel(/cvv/i);

    this.continueToCheckoutButton = page.getByRole('button', { name: /continue to checkout/i });
  }

  async goto() {
    await this.page.goto('/basket');
    await expect(this.page).toHaveURL(/\/basket/);
    await expect(this.heading).toBeVisible();
  }

  async expectHasAtLeastOneItem() {
    // If there is at least one item, Delete Item should be visible.
    await expect(this.deleteItemLink).toBeVisible();
  }

  async fillCheckoutFormValidData() {
    await this.firstName.fill('Ali');
    await this.lastName.fill('Neimarlija');
    await this.email.fill('you@example.com');
    await this.address1.fill('123 Main St');
    await this.address2.fill('Apartment 2');
    // Select first non-placeholder options to avoid locale/value assumptions.
    await this.country.selectOption({ index: 1 });
    await this.city.selectOption({ index: 1 });
    await this.zip.fill('71000');

    await this.nameOnCard.fill('Ali Neimarlija');
    await this.cardNumber.fill('4111111111111111');
    await this.expiration.fill('12/26');
    await this.cvv.fill('123');

    // Choose Collect to avoid shipping price differences
    await this.collectRadio.check();
  }

  async clickContinueToCheckout() {
    await this.continueToCheckoutButton.click();
  }
}
