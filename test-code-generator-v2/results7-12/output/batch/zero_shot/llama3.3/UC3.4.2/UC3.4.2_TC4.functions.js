import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { openCensusSheetPageAndClickAzioniButton } from '../UC3.4/UC3.4_TC1.functions.js';

export const deleteMultipleCensusSheets = async (page, reporter) => {
  await openCensusSheetPageAndClickAzioniButton(page, reporter);
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioneDelete();
  await censusSheetPage.clickConfirmAzioneDelete();
  await censusSheetPage.clickAzioneDelete();
  await censusSheetPage.clickConfirmAzioneDelete();
  if (reporter) {
    reporter.addStep('Delete multiple census sheets', true);
  }
};

export const verifyMultipleDeleteSuccessMessage = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify multiple delete success message', true);
  }
};