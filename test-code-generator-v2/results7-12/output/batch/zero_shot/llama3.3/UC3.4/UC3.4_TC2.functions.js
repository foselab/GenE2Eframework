import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

export const openCensusSheetPageAndClickUnsupportedAzione = async (page, reporter) => {
  await loginWithValidCredentials(page, null);
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.open();
  await censusSheetPage.clickAzioniButton();
  await censusSheetPage.clickAzioneDelete();
  if (reporter) {
    reporter.addStep('Open census sheet page and click unsupported azione', true);
  }
};

export const verifyUnsupportedAzioneMessage = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify unsupported azione message', true);
  }
};