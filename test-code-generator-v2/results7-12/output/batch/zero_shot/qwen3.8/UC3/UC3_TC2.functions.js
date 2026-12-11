import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const attemptAccessWithoutAuth = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Tenta di accedere direttamente all’URL della sezione schede censimento senza login', true);
  }
  await page.goto(process.env.E2E_CTS_URL, { waitUntil: 'domcontentloaded', timeout: 30000 });

  const loginPage = new LoginPage(page);

  if (reporter) {
    reporter.addStep('Inserisci credenziali non valide o lascia i campi vuoti', true);
  }
  await loginPage.login('invalid_user@example.com', 'wrong_password');

  if (reporter) {
    reporter.addStep('L’accesso viene negato e compare un messaggio di errore', true);
  }
  await expect(page).toHaveURL(/login|auth|signin/i, { timeout: 10000 });
};