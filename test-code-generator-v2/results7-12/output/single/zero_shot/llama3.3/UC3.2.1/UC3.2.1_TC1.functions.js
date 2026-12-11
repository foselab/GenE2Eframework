import { openCensusSheetPage, verifyCensusSheetPageOpened } from '../UC3/UC3_TC1.functions.js';

import { searchWithValidParameters, executeSearch, verifySearchResults } from '../UC3.2/UC3.2_TC1.functions.js';

import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const searchWithValidName = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.searchInput.click();
  await censusSheetPage.searchInput.fill('Abriola');
  await censusSheetPage.searchInput.press('Enter');
  await expect(censusSheetPage.searchInput).toHaveValue('Abriola', { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Inserisci un nome valido nella barra di ricerca', true);
  }
};

export const confirmSearch = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});
  await expect(censusSheetPage.page).toHaveURL(/censustechsheet\//, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Conferma la ricerca', true);
  }
};

export const viewCensusSheetDetails = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Visualizza i dettagli delle schede censimento trovate', true);
  }
};