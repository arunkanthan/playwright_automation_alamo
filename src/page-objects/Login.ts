import type { Page } from 'playwright';
import { BasePage } from './BasePage';

const errorModalSelector =  "//ion-modal[@aria-label='ERROR']";

export class Login extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  //Dynamic loocators
 async getSignInButton() {
    const desktopSignIn = this.page.getByRole('button', { name: 'Sign In', exact: true })
      .or(this.page.getByRole('link', { name: 'Sign In', exact: true }))
      .first();

    if (await desktopSignIn.isVisible().catch(() => false)) {
      return desktopSignIn;
    }

    const openMenu = this.page.getByRole('button', { name: 'Open menu' });
    await openMenu.waitFor({ state: 'visible', timeout: 10000 });
    await openMenu.click();

    const accountTab = this.page.getByRole('tab', { name: 'ACCOUNT', exact: true });
    await accountTab.waitFor({ state: 'visible', timeout: 10000 });
    await accountTab.click();

    return this.page.getByRole('tab', { name: 'SIGN IN', exact: true });
  }


  async gotoShow(slug: string, market = 'austin') {
    await this.goto(`https://drafthouse.com/${market}/show/${slug}`);
    await this.title();
  }


  async SignIn(
    email = process.env.DRAFTHOUSE_EMAIL || 'test.user@drafthouse.com',
    password = process.env.DRAFTHOUSE_PASSWORD || 'Fantastic21',
    timeout = 10000
  ) {
    const signIn = await this.getSignInButton();
    await signIn.waitFor({ state: 'visible', timeout });
    await signIn.click();

    const emailField = this.page.getByRole('textbox', { name: 'EMAIL', exact: true });
    await emailField.waitFor({ state: 'visible', timeout });
    await emailField.fill(email);

    const passwordField = this.page.getByRole('textbox', { name: 'PASSWORD', exact: true });
    await passwordField.waitFor({ state: 'visible', timeout });
    await passwordField.fill(password);

    const submitButton = this.page.getByRole('button', {
      name: /SIGN IN/i,
    });
    await submitButton.waitFor({ state: 'visible', timeout });
    await submitButton.click();
  }

    async isErrorModalDisplayed(timeout = 10000) {
    const modal = this.page.locator(errorModalSelector);
    return await modal.isVisible({ timeout }).catch(() => false);
  }
}