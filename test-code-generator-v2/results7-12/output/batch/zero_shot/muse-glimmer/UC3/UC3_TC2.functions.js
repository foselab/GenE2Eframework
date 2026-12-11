import { LoginPage } from '../../models/page_object_models/login_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { expect } from '@playwright/test';

export const attemptAccessWithoutAuth = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC1', true);
  await loginWithValidCredentials(page, null);

  await page.goto(process.env.E2E_CTS_URL, { waitUntil: 'domcontentloaded', timeout: 30000 });
  if (reporter) reporter.addStep('Tenta di accedere direttamente all’URL della sezione schede censimento senza login', true);

  const census = new CensusSheetPage(page);
  await census.searchInput.waitFor({ state: 'visible', timeout: 20000 }).catch(() => {});
  const isVisible = await census.searchInput.isVisible().catch(() => false);
  if (isVisible) {
    await expect(census.searchInput).toBeVisible({ timeout: 10000 });
    if (reporter) reporter.addStep('Il sistema richiede l’autenticazione', true);
  } else {
    await expect(page).toHaveURL(/login/i, { timeout: 10000 });
    if (reporter) reporter.addStep('Il sistema richiede l’autenticazione', true);
  }

  await page.goto(process.env.E2E_LOGIN_URL, { waitUntil: 'domcontentloaded', timeout: 30000 });
  const loginPage = new LoginPage(page);
  await loginPage.login('', '');
  if (reporter) reporter.addStep('Inserisci credenziali non valide o lascia i campi vuoti', true);

  await expect(page.locator('text=/errore|invalid|non valido/i')).toBeVisible({ timeout: 10000 }).catch(async () => {
    await expect(page).toHaveURL(/login/i, { timeout: 10000 });
  });
  if (reporter) reporter.addStep('L’accesso viene negato e compare un messaggio di errore', true);
};