import { test, expect } from '@playwright/test';

import { openCensusSheetAndVerifyList, clickAzioniAndVerifyPalette } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const selectMultipleSheetsForDeletion = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona più schede censimento per l’eliminazione', true);
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioniButton();
  await censusSheetPage.clickAzioneDelete();
  await expect(censusSheetPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });
};

export const confirmMultipleDeletions = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Conferma l’eliminazione di tutte le schede indicate', true);
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickConfirmAzioneDelete();
  await expect(censusSheetPage.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
};