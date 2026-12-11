import { test, expect } from '@playwright/test';

import { openCensusSheetAndVerifyList, clickAzioniAndVerifyPalette } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const selectDeleteNonExistentSheet = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona l’operazione di cancellazione di una scheda censimento non esistente', true);
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.searchByName('SchedaNonEsistente12345');
  await censusSheetPage.clickAzioniButton();
  await censusSheetPage.clickAzioneDelete();
  await expect(censusSheetPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });
};

export const attemptConfirmDeleteNonExistent = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Tenta di confermare l’eliminazione', true);
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickConfirmAzioneDelete();
  await expect(censusSheetPage.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
};