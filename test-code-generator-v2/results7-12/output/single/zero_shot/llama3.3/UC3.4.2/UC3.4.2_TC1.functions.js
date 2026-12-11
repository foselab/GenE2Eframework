import { openCensusSheetPage, verifyCensusSheetPageOpened } from '../UC3/UC3_TC1.functions.js';

import { loginWithValidCredentials, verifyLoginSuccess } from '../UC1/UC1_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

export const clickAzioneDelete = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioneDelete();
  if (reporter) {
    reporter.addStep('Click azione delete', true);
  }
};

export const clickConfirmAzioneDelete = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickConfirmAzioneDelete();
  if (reporter) {
    reporter.addStep('Click conferma azione delete', true);
  }
};

export const verifyDeleteSuccessMessage = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify delete success message', true);
  }
};