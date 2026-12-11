import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const performInvalidLogin = async (page, reporter) => {
  const loginPage = new LoginPage(page);

  if (reporter) {
    reporter.addStep('Inserisci credenziali errate nel form di login', true);
  }

  await loginPage.open();
  await loginPage.clickLoginLink();
  await loginPage.fillEmail('wrong-email@example.com');
  await loginPage.fillPassword('wrong-password');

  if (reporter) {
    reporter.addStep('Clicca il tasto "Login"', true);
  }

  await loginPage.clickLoginButton();

  if (reporter) {
    reporter.addStep('Visualizza la possibilità di riprovare l\'accesso', true);
  }

  await loginPage.waitForErrorMessage();
  const errorMessage = await loginPage.getErrorMessage();
  expect(errorMessage.length).toBeGreaterThan(0);
  
  // Verify that the login form is still accessible to retry
  await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
  await expect(loginPage.passwordInput).toBeVisible({ timeout: 10000 });
  await expect(loginPage.loginButton).toBeVisible({ timeout: 10000 });
};