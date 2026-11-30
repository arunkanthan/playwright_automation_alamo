import type { Page } from 'playwright';
import { BasePage } from './BasePage';


const userNameSelector = "//ion-button[@data-subnav-name='{}']";
const profileMenuSelector = 'ion-icon';
const calendarToggleSelector = '.toggle-inner';

export class HomePage extends BasePage {
  constructor(page: Page) {
    
    super(page);
  }

  async acceptCookies(timeout = 10000) {
    await this.acceptCookiesIfPresent(timeout);
  }

  async hasAboutLink() {
    const el = await this.page.$('text=/About/i');
    return !!el;
  }

   async hasProfileLink() {
    const el = await this.page.locator(profileMenuSelector);
    return !!el;
  }

  async userNameIsVisible(userName: string, timeout = 10000) {
    const desktopAccount = this.page.getByRole('button', {
      name: new RegExp(`${userName} account menu`, 'i'),
    });

    await desktopAccount.waitFor({ state: 'visible', timeout }).catch(() => {});
    if (await desktopAccount.isVisible().catch(() => false)) {
      return true;
    }

    const mobileSignedIn = this.page.getByText(/Signed in:/i);
    await mobileSignedIn.waitFor({ state: 'visible', timeout }).catch(() => {});
    return await mobileSignedIn.isVisible().catch(() => false);
  }

  async navigateToMarket(marketName: string, timeout = 10000) {
    const desktopDropdown = this.page.getByRole('button', { name: 'Choose your Alamo location' });

    if (await desktopDropdown.isVisible().catch(() => false)) {
      await desktopDropdown.click();

      const marketOption = this.page.getByRole('link', { name: new RegExp(marketName, 'i') }).first()
        .or(this.page.getByRole('button', { name: new RegExp(marketName, 'i') }).first());

      await marketOption.waitFor({ state: 'visible', timeout });
      await Promise.all([
        this.page.waitForURL(new RegExp(`.*${marketName.toLowerCase()}.*`, 'i'), { timeout }),
        marketOption.click(),
      ]);
      return;
    }

    const openMenu = this.page.getByRole('button', { name: 'Open menu' });
    await openMenu.waitFor({ state: 'visible', timeout });
    await openMenu.click();

    const marketOption = this.page.getByRole('link', { name: new RegExp(`^${marketName}$`, 'i') });
    await marketOption.waitFor({ state: 'visible', timeout });
    await Promise.all([
      this.page.waitForURL(new RegExp(`.*${marketName.toLowerCase()}.*`, 'i'), { timeout }),
      marketOption.click(),
    ]);
  }


  async toggleCalendar() {
    const calendarSwitch = this.page.getByRole('switch', { name: 'CALENDAR VIEW' });
    await calendarSwitch.waitFor({ state: 'visible', timeout: 10000 });
    await calendarSwitch.click({ force: true });
  }

  async isCalendarToggleOn(timeout = 10000) {
    const calendarSwitch = this.page.getByRole('switch', { name: 'CALENDAR VIEW' });
    await calendarSwitch.waitFor({ state: 'visible', timeout });
    return (await calendarSwitch.getAttribute('aria-checked')) === 'true';
  }

  async closeCineramaDomeIfExists(timeout = 10000) {
    const closeButton = this.page.getByRole('button', {
      name: /close cinerama dome/i,
    });

    await closeButton.waitFor({ state: 'visible', timeout }).catch(() => {});
    if (await closeButton.isVisible().catch(() => false)) {
      await closeButton.click();
      await closeButton.waitFor({ state: 'hidden', timeout }).catch(() => {});
    }
  }
}
