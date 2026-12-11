import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { openCensusSheetPageAndClickAzioniButton } from '../UC3.4/UC3.4_TC1.functions.js';

export const tryToDeleteNonExistingCensusSheet = async (page, reporter) => {
  await openCensusSheetPageAndClickAzioniButton(page, reporter);
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioneDelete();
  await expect(censusSheetPage.deleteSuccessMessage).not.toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Try to delete non existing census sheet', true);
  }
};

export const verifyErrorMessage = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.page.locator('.swal2-html-container')).toContainText('E\' stato eliminato', { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify error message', true);
  }
};