const { test, expect } = require('@playwright/test');
const { TestData } = require('../Common/TestData');

test('Login with valid credentials', async ({ page }) => {
  await page.goto('https://testing101.net', { waitUntil: 'networkidle' });
  await expect(page).toHaveTitle('Testing 101 | Software Testing 101');

  await page.getByText('Log In', { exact: true }).first().click();
  await expect(page.getByTestId('signUp.switchToSignUpDescription'))
    .toHaveText('Already a member?');
  await page.getByTestId('signUp.switchToSignUp').click();

  await page.locator('input[type="email"]').fill(TestData.login.validEmail);
  await page.locator('input[type="password"]').fill(TestData.login.validPassword);
  await page.getByTestId('buttonElement').filter({ hasText: 'Log In' }).click();

  const accountMenu = page.getByTestId('handle-button');
  await expect(accountMenu).toHaveAttribute('aria-label', 'welita.luisa account');
  await accountMenu.click();
  await page.getByText('Log Out', { exact: true }).click();

  await expect(page.getByTestId('handle-button')).toContainText('Log In');
});
