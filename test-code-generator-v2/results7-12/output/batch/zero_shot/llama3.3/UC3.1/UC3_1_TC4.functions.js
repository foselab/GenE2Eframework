import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

export const openCensusSheetPageWithPagination = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.open();
  if (reporter) {
    reporter.addStep('Open census sheet page with pagination', true);
  }
};

export const navigateThroughPages = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await page.locator('text="Next"').click();
  await page.locator('text="Previous"').click();
  if (reporter) {
    reporter.addStep('Navigate through pages', true);
  }
};

export const verifyPagesAreLoaded = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  const rowsCount = await censusSheetPage.getRowsCount();
  await expect(rowsCount).toBeGreaterThan(0);
  if (reporter) {
    reporter.addStep('Verify pages are loaded', true);
  }
};