import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetPage } from '../UC3/UC3_TC1.functions.js';

export const searchWithSpecialCharacters = async (page, reporter) => {
  await openCensusSheetPage(page, reporter);
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.searchByName('Abriola!');
  if (reporter) {
    reporter.addStep('Search with special characters', true);
  }
};

export const verifyResults = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.page.locator('table tbody tr')).toHaveCount(1, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify results', true);
  }
};

export const verifyAccuracy = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.page.locator('table tbody tr')).toContainText('Abriola', { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify accuracy', true);
  }
};