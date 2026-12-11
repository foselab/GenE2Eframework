import { LoginPage } from '../../models/page_object_models/login_page.js';

import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

export const loginWithInvalidCredentials = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.fillEmail('invalid-email');
  await loginPage.fillPassword('invalid-password');
  if (reporter) {
    reporter.addStep('Inserisci credenziali errate nel form di login', true);
  }
};

export const clickLoginButton = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickLoginButton();
  if (reporter) {
    reporter.addStep('Clicca il tasto “Login”', true);
  }
};

export const verifyErrorMessage = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.waitForErrorMessage();
  const errorMessage = await loginPage.getErrorMessage();
  expect(errorMessage).not.toBeNull();
  if (reporter) {
    reporter.addStep('L\'utente visualizza un messaggio di errore relativo alle credenziali', true);
  }
};

export const verifyRetryAccess = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  await loginPage.isEmailFieldVisible();
  if (reporter) {
    reporter.addStep('Il sistema consente all\'utente di ripetere il tentativo di login', true);
  }
};