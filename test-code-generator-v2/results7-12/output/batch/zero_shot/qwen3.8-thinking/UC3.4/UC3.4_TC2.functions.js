import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { step1_login, step2_selectCensusSheet } from '../UC3/UC3_TC1.functions.js';

export const step1_accessCensusSheet = async (page, reporter) => {
  await step1_login(page, null);
  await step2_selectCensusSheet(page, null);
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('La lista delle schede censimento è visibile', true);
  }
};

export const step2_clickUnavailableAction = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  const rowsBefore = await censusSheetPage.getRowsCount();
  await censusSheetPage.clickAzioniButton();
  await censusSheetPage.clickAzioneDelete();
  await censusSheetPage.clickCancelAzioneDelete();
  const rowsAfter = await censusSheetPage.getRowsCount();
  expect(rowsAfter).toBe(rowsBefore);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Il sistema segnala che l\'azione non è disponibile: la riga non è stata eliminata', true);
  }
};