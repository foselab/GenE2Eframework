import { openCensusSheetPage, verifyCensusSheetPageOpened } from '../UC3/UC3_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

export const verifyDetailPageReadOnly = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify detail page is read-only', true);
  }
};

export const tryModifyGeneralData = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.detailGeneralDataHeading.click();
  await expect(censusSheetPage.detailAreaNameInput).not.toBeEditable({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Try to modify general data', true);
  }
};

export const verifyNoEditingOptions = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.editOption).not.toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify no editing options are available', true);
  }
};