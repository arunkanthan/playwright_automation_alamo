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
    const selector = userNameSelector.replace('{}', userName);
    const profileMenu = this.page.getByRole('listitem').filter({ hasText: userName });
    await profileMenu.waitFor({ state: 'visible', timeout });
    return await profileMenu.isVisible();
  }

  async navigateToMarket(marketName: string, timeout = 10000) {
    const marketDropdown = this.page.getByRole('button', { name: 'Choose your Alamo location' });
    await marketDropdown.waitFor({ state: 'visible', timeout });
    await marketDropdown.click();

    const marketOption = this.page.getByRole('link', { name: new RegExp(marketName, 'i') }).first();
    await marketOption.waitFor({ state: 'visible', timeout });
    await Promise.all([
      this.page.waitForURL(/.*austin.*/, { timeout }),
      marketOption.click(),
    ]);
  }


  async toggleCalendar() {
    const calendarToggle = this.page.locator(calendarToggleSelector).nth(0);
    await calendarToggle.waitFor({ state: 'visible', timeout: 10000 });
    await calendarToggle.click();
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
