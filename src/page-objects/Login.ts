import type { Page } from 'playwright';
import { BasePage } from './BasePage';

// const heroTitleSelector = '.adc-hero__title';
// const heroBuyTicketsButtonSelector = '.adc-hero__buy-tickets-btn';
// const heroSectionSelector = '.adc-show-page__hero';
// const stickyBarSelector = '.adc-hero__sticky-scroll';
// const metaInlineSelector =
//   '.adc-film-description-mobile__meta-inline, .adc-film-description-details__meta-inline';
// const descriptionHeadingSelector = '.adc-film-description-details__headline';
// const descriptionBodySelector = '.adc-film-description-details__description';
// const trailerSectionSelector = '.adc-trailer-section';
// const trailerThumbnailSelector = '.adc-video-wrapper__thumbnail';
// const trailerIframeSelector = '.adc-video-wrapper iframe';

const emailFieldSelector = '#ion-input-2';
const passwordFieldSelector = '#ion-input-3';
const submitButtonSelector = '';
const errorModalSelector =  "//ion-modal[@aria-label='ERROR']";

export class Login extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  //Dynamic loocators
 async getSignInButton() {
    return this.page.getByRole('button', { name: 'Sign In' });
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

    const emailField = this.page.locator(emailFieldSelector);
    await emailField.waitFor({ state: 'visible', timeout });
    await emailField.fill(email);

    const passwordField = this.page.locator(passwordFieldSelector);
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