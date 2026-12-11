import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const selectDeleteOperation = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  await censusSheetPage.clickAzioneDelete();

  await expect(censusSheetPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Il sistema richiede la conferma dell\'eliminazione', true);
  }
};

export const cancelDeleteOperation = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  const rowsBefore = await censusSheetPage.getRowsCount();

  await censusSheetPage.clickCancelAzioneDelete();

  await expect(censusSheetPage.confirmDeleteButton).not.toBeVisible({ timeout: 10000 });
  await expect.poll(() => censusSheetPage.getRowsCount(), { timeout: 10000 }).toBe(rowsBefore);

  if (reporter) {
    reporter.addStep('L\'eliminazione è annullata e la scheda è ancora presente nella tabella', true);
  }
};
