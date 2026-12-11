import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const performEmptyUsernameLogin = async (page, reporter) => {
  const loginPage = new LoginPage(page);

  if (reporter) {
    reporter.addStep('Lascia vuoto il campo username e inserisci una password', true);
  }

  await loginPage.open();
  await loginPage.clickLoginLink();
  
  // Leave email field empty and fill password
  await loginPage.fillPassword('SomePassword123!');

  if (reporter) {
    reporter.addStep('Clicca il tasto "Login"', true);
  }

  await loginPage.clickLoginButton();

  if (reporter) {
    reporter.addStep('Visualizza la possibilità di correggere l\'input', true);
  }

  await loginPage.waitForErrorMessage();
  const errorMessage = await loginPage.getErrorMessage();
  expect(errorMessage.length).toBeGreaterThan(0);
  
  // Verify that the login form is still accessible to correct the input
  await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
  await expect(loginPage.passwordInput).toBeVisible({ timeout: 10000 });
  await expect(loginPage.loginButton).toBeVisible({ timeout: 10000 });
};