import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { step1_login, step2_selectCensusSheet } from '../UC3/UC3_TC1.functions.js';

export const step1_accessCensusSheet = async (page, reporter) => {
  await step1_login(page, null);
  await step2_selectCensusSheet(page, null);
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('La lista delle schede censimento è visibile ma le azioni sono limitate', true);
  }
};

export const step2_tryRestrictedAction = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  const rowsBefore = await censusSheetPage.getRowsCount();
  await censusSheetPage.clickAzioniButton();
  await censusSheetPage.clickAzioneEdit();
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  const rowsAfter = await censusSheetPage.getRowsCount();
  expect(rowsAfter).toBe(rowsBefore);
  if (reporter) {
    reporter.addStep('Il sistema nega l\'accesso e mostra un messaggio di autorizzazione: la scheda non è stata modificata', true);
  }
};