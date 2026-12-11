import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { expect } from '@playwright/test';

export const accessCensusSheetSection = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC1 - utente autenticato', true);
  await loginWithValidCredentials(page, null);
  if (reporter) reporter.addStep('Accedi alla piattaforma e autenticati correttamente', true);

  await expect(page).toHaveURL(/^(?!.*idp\.smartcityplatform).*/, { timeout: 10000 });
  if (reporter) reporter.addStep('La dashboard principale viene visualizzata', true);

  const sidebar = new SidebarPage(page);
  await sidebar.clickCensusSheetLink();
  if (reporter) reporter.addStep('Seleziona la voce del menù laterale relativa alle schede censimento', true);

  const census = new CensusSheetPage(page);
  await census.searchInput.waitFor({ state: 'visible', timeout: 20000 });
  await expect(census.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('La sezione delle schede censimento si apre correttamente', true);
};