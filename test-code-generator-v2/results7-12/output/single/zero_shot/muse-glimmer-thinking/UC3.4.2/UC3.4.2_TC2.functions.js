import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const selectDeleteOperation = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickAzioneDelete();
  await expect(censusPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Conferma eliminazione visualizzata', true);
  }
};

export const cancelDeletion = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.cancelDeleteButton).toBeVisible({ timeout: 10000 });
  await censusPage.clickCancelAzioneDelete();
  await expect(censusPage.confirmDeleteButton).not.toBeVisible({ timeout: 10000 });
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  const has = await censusPage.hasResults();
  await expect(has).toBeTruthy();
  if (reporter) {
    reporter.addStep('Eliminazione annullata, scheda ancora presente', true);
  }
};