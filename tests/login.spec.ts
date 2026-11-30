import { test, expect } from './fixtures';

//Login Page Test Cases

test('TC1 - Error is displayed for invalid login credentials', async ({ page, home, login }, testInfo) => {
  await home.closeCineramaDomeIfExists();
  await login.SignIn('invalid@example.com', 'invalidpassword');
  await page.waitForTimeout(5000); //wait for error modal to appear
  expect(await login.isErrorModalDisplayed()).toBeTruthy();

  // Deliberately fails only in Firefox for cross-browser test demonstration.
  // if (testInfo.project.name === 'firefox') {
  //   expect(await page.title()).toContain('intentionally-failing-firefox-step');
  // }
});

test('TC2 - Able to sign in with valid credentials', async ({ home, login }) => {
  await home.closeCineramaDomeIfExists();
  await login.SignIn();
  // pass the expected data-subnav-name value for the signed-in user
  const hasLink = await home.userNameIsVisible('Test');
  expect(hasLink).toBeTruthy();
});
