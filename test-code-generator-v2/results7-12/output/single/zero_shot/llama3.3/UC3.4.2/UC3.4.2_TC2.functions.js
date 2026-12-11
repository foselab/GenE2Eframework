import { openCensusSheetPage, verifyCensusSheetPageOpened } from '../UC3/UC3_TC1.functions.js';

import { loginWithValidCredentials, verifyLoginSuccess } from '../UC1/UC1_TC1.functions.js';

import { clickAzioniButton, verifyAzioniPalette } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

export const clickDeleteButton = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioneDelete();
  if (reporter) {
    reporter.addStep('Click delete button', true);
  }
};

export const clickCancelDeleteButton = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.cancelDeleteButton.click();
  if (reporter) {
    reporter.addStep('Click cancel delete button', true);
  }
};

export const verifyDeleteConfirmation = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify delete confirmation', true);
  }
};

export const verifyDeleteCancelled = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.deleteSuccessMessage).not.toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify delete cancelled', true);
  }
};