import { openCensusSheetPage, verifyCensusSheetPageOpened } from '../UC3/UC3_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

export const clickAzioniColumn = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioniColumn();
  if (reporter) {
    reporter.addStep('Click azioni column', true);
  }
};

export const clickSchedaColumn = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickSchedaColumn();
  if (reporter) {
    reporter.addStep('Click scheda column', true);
  }
};

export const verifyTableIsVisible = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.page.locator('table')).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify table is visible', true);
  }
};

export const verifyRowsAreOrdered = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  const rowsCount = await censusSheetPage.getRowsCount();
  const firstRowText = await censusSheetPage.getRowText(0);
  await censusSheetPage.clickSchedaColumn();
  const firstRowTextAfterSorting = await censusSheetPage.getRowText(0);
  expect(firstRowText).not.toEqual(firstRowTextAfterSorting);
  if (reporter) {
    reporter.addStep('Verify rows are ordered', true);
  }
};

export const verifyAllColumnsAreVisible = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.page.evaluate(() => {
    const table = document.querySelector('table');
    const columns = table.querySelectorAll('th');
    columns.forEach((column) => {
      expect(column).toBeVisible({ timeout: 10000 });
    });
  });
  if (reporter) {
    reporter.addStep('Verify all columns are visible', true);
  }
};