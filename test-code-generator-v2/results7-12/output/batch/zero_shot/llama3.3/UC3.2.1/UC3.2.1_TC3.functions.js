import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetPage } from '../UC3/UC3_TC1.functions.js';

export const searchWithEmptyName = async (page, reporter) => {
  await openCensusSheetPage(page, reporter);
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.searchByName('');
  if (reporter) {
    reporter.addStep('Search with empty name', true);
  }
};

export const verifyError = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.page.locator('.swal2-html-container')).toContainText('Inserire il nome', { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify error', true);
  }
};

export const searchWithValidNameAfterError = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.searchByName('Abriola');
  if (reporter) {
    reporter.addStep('Search with valid name after error', true);
  }
};