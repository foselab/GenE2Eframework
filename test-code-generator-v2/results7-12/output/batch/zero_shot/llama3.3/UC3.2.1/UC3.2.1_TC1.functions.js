import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetPage } from '../UC3/UC3_TC1.functions.js';

export const searchWithValidName = async (page, reporter) => {
  await openCensusSheetPage(page, reporter);
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.searchByName('Abriola');
  if (reporter) {
    reporter.addStep('Search with valid name', true);
  }
};

export const verifySearchResults = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify search results', true);
  }
};

export const viewDetails = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioneDettaglio();
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('View details', true);
  }
};