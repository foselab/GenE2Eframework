import { test, expect } from '@playwright/test';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

export const attemptDashboardAccessWithoutAuthorization = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla piattaforma come utente non registrato', true);
  }
  await performValidLogin(page, null);

  if (reporter) {
    reporter.addStep('La home page della piattaforma è visibile ma senza accesso alle funzioni riservate', true);
  }
  await expect(page).toHaveURL(process.env.E2E_HOME_URL, { timeout: 10000 });

  if (reporter) {
    reporter.addStep('Tenta di accedere direttamente alla dashboard tramite URL', true);
  }
  await page.goto(process.env.E2E_DASHBOARD_URL, { waitUntil: 'networkidle' });

  if (reporter) {
    reporter.addStep('Viene richiesta la registrazione o il login per procedere', true);
  }
  await expect(page).toHaveURL(process.env.E2E_LOGIN_URL, { timeout: 10000 });
};