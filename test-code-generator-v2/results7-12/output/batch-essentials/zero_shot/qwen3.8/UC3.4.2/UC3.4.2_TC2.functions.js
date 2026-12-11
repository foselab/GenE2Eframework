import { test, expect } from '@playwright/test';

import { openCensusSheetAndVerifyList, clickAzioniAndVerifyPalette } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const selectDeleteOperation = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona l’operazione di cancellazione di una scheda censimento esistente', true);
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioniButton();
  await censusSheetPage.clickAzioneDelete();
  await expect(censusSheetPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });
};

export const cancelDeleteOperation = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Annulla l’eliminazione della scheda indicata', true);
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickCancelAzioneDelete();
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
};