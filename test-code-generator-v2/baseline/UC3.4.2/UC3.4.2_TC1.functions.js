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

export const confirmDeleteOperation = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  await censusSheetPage.clickConfirmAzioneDelete();
  await expect(censusSheetPage.deleteSuccessMessage).toBeVisible({ timeout: 10000 });

  await censusSheetPage.clickDeleteSuccessButton();
  await expect(censusSheetPage.confirmDeleteButton).not.toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('La scheda è eliminata e il messaggio di conferma è visualizzato', true);
  }
};
