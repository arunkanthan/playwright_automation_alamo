import { test as base, expect } from '@playwright/test';
import { Login } from '../src/page-objects/Login';
import { HomePage } from '../src/page-objects/HomePage';

type Fixtures = {
  home: HomePage;
  login: Login;
};

export const test = base.extend<Fixtures>({
  home: async ({ page }, use) => {
    const home = new HomePage(page as any);
    await home.goto(process.env.DRAFTHOUSE_PROD_URL || 'https://drafthouse.com');
    await home.acceptCookies();
    await page.waitForTimeout(10000); //wait for reload after accepting cookies
    await use(home);
  },

  login: async ({ page, home }, use) => {
    void home; // depend on home fixture to ensure navigation + cookie acceptance run first
    await use(new Login(page as any));
  },
});

export { expect };
