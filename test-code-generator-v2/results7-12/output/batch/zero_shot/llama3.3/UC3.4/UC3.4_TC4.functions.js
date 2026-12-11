import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

export const openCensusSheetPageAndSelectMultipleAzioni = async (page, reporter) => {
  await loginWithValidCredentials(page, null);
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.open();
  await censusSheetPage.clickAzioniButton();
  await censusSheetPage.clickAzioneDownload();
  await censusSheetPage.clickAzioneEdit();
  if (reporter) {
    reporter.addStep('Open census sheet page and select multiple azioni', true);
  }
};

export const verifyMultipleAzioniExecution = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.actionDropdown).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify multiple azioni execution', true);
  }
};