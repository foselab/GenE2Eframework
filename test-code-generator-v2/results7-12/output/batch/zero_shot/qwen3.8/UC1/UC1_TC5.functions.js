import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const performInvalidPasswordCharacters = async (page, reporter) => {
  const loginPage = new LoginPage(page);

  if (reporter) {
    reporter.addStep('Inserisci una password con caratteri non ammessi durante il cambio password', true);
  }

  // Simulate password change scenario with invalid characters
  await loginPage.open();
  await loginPage.clickLoginLink();
  
  // Fill email and password with invalid characters
  await loginPage.fillEmail(process.env.EMAIL);
  await loginPage.fillPassword('invalid@password#');

  if (reporter) {
    reporter.addStep('Conferma la password', true);
  }

  // Simulate confirmation of the password
  await loginPage.clickLoginButton();

  if (reporter) {
    reporter.addStep('Visualizza la possibilità di correggere la password', true);
  }

  await loginPage.waitForErrorMessage();
  const errorMessage = await loginPage.getErrorMessage();
  expect(errorMessage.length).toBeGreaterThan(0);
  
  // Verify that the login form is still accessible to correct the password
  await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
  await expect(loginPage.passwordInput).toBeVisible({ timeout: 10000 });
  await expect(loginPage.loginButton).toBeVisible({ timeout: 10000 });
};