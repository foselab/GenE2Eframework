import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const performSQLInjectionAttempt = async (page, reporter) => {
  const loginPage = new LoginPage(page);

  if (reporter) {
    reporter.addStep('Inserisci una stringa di testo che simula un attacco di SQL injection nel campo username', true);
  }

  await loginPage.open();
  await loginPage.clickLoginLink();
  
  // Attempt SQL injection in the email field
  const sqlInjectionString = "admin' OR '1'='1";
  await loginPage.fillEmail(sqlInjectionString);
  await loginPage.fillPassword('SomePassword123!');

  if (reporter) {
    reporter.addStep('Clicca il tasto "Login"', true);
  }

  await loginPage.clickLoginButton();

  if (reporter) {
    reporter.addStep('Verifica che il sistema non abbia subito danni', true);
  }

  // Verify that the system displays a generic error message
  await loginPage.waitForErrorMessage();
  const errorMessage = await loginPage.getErrorMessage();
  expect(errorMessage.length).toBeGreaterThan(0);
  
  // Verify that the system remains functional by checking that the login form is still accessible
  await expect(loginPage.emailInput).toBeVisible({ timeout: 10000 });
  await expect(loginPage.passwordInput).toBeVisible({ timeout: 10000 });
  await expect(loginPage.loginButton).toBeVisible({ timeout: 10000 });
};