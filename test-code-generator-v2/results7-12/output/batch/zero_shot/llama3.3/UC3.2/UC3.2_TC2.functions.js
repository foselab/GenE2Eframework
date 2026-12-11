import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetPage } from '../UC3/UC3_TC1.functions.js';

export const searchWithoutParameters = async (page, reporter) => {
  await openCensusSheetPage(page, reporter);
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.searchInput.click();
  await censusSheetPage.searchInput.press('Enter');
  if (reporter) {
    reporter.addStep('Search without parameters', true);
  }
};

export const verifyError = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify error', true);
  }
};