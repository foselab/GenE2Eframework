import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const selectDeletionOperation = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickAzioneDelete();
  await expect(censusPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Viene richiesta la conferma dell’eliminazione', true);
  }
};

export const confirmDeletion = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickConfirmAzioneDelete();
  await expect(censusPage.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
  await expect(censusPage.deleteSuccessButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Il sistema elimina la scheda e visualizza un messaggio di conferma', true);
  }
};