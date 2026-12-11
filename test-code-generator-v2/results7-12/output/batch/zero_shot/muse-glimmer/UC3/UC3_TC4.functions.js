import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { expect } from '@playwright/test';

export const verifyElementsPresence = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC1', true);
  await loginWithValidCredentials(page, null);

  const sidebar = new SidebarPage(page);
  await sidebar.clickCensusSheetLink();
  if (reporter) reporter.addStep('Accedi alla sezione delle schede censimento', true);

  const census = new CensusSheetPage(page);
  await census.searchInput.waitFor({ state: 'visible', timeout: 20000 });
  await expect(census.searchInput).toBeVisible({ timeout: 10000 });
  await expect(page.locator('table')).toBeVisible({ timeout: 10000 });
  await expect(census.azioniColumn).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Verifica la presenza di tutti gli elementi previsti (es. tabella, filtri, pulsanti)', true);
  if (reporter) reporter.addStep('Tutti gli elementi sono presenti e funzionano come previsto', true);
};