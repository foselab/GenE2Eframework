import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { expect } from '@playwright/test';

export const accessWithSpecialChars = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC1', true);
  await loginWithValidCredentials(page, null);
  if (reporter) reporter.addStep('Accedi alla piattaforma e autenticati', true);

  await expect(page).toHaveURL(/^(?!.*idp\.smartcityplatform).*/, { timeout: 10000 });
  if (reporter) reporter.addStep('La dashboard principale viene visualizzata', true);

  const specialUrl = process.env.E2E_CTS_URL + '?test=!@#$%';
  await page.goto(specialUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
  if (reporter) reporter.addStep('Modifica manualmente l’URL del menù laterale aggiungendo caratteri speciali', true);

  const census = new CensusSheetPage(page);
  await census.searchInput.waitFor({ state: 'visible', timeout: 20000 });
  await expect(census.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Il sistema gestisce correttamente i caratteri speciali e apre la sezione', true);
};