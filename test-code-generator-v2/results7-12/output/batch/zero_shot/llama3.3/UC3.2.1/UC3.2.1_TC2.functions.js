import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetPage } from '../UC3/UC3_TC1.functions.js';

export const searchWithNonExistentName = async (page, reporter) => {
  await openCensusSheetPage(page, reporter);
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.searchByName('NonExistentName');
  if (reporter) {
    reporter.addStep('Search with non-existent name', true);
  }
};

export const verifyNoResults = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.page.locator('table tbody tr')).toHaveCount(0, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify no results', true);
  }
};

export const verifyFeedbackMessage = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.page.locator('.swal2-html-container')).toContainText('Nessun risultato trovato', { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify feedback message', true);
  }
};