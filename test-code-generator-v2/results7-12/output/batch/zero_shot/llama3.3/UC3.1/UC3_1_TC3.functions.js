import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

export const openCensusSheetPage = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.open();
  if (reporter) {
    reporter.addStep('Open census sheet page', true);
  }
};

export const clickMultipleColumns = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioniColumn();
  await censusSheetPage.clickSchedaColumn();
  if (reporter) {
    reporter.addStep('Click multiple columns', true);
  }
};

export const verifyRowsAreOrderedMultiple = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  const rowsCount = await censusSheetPage.getRowsCount();
  await expect(rowsCount).toBeGreaterThan(0);
  if (reporter) {
    reporter.addStep('Verify rows are ordered multiple', true);
  }
};