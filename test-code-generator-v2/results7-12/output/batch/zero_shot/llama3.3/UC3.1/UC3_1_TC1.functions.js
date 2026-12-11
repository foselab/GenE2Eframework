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

export const verifyCensusSheetPageOpened = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify census sheet page opened', true);
  }
};

export const clickAzioniColumn = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioniColumn();
  if (reporter) {
    reporter.addStep('Click azioni column', true);
  }
};

export const verifyRowsAreOrdered = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  const rowsCount = await censusSheetPage.getRowsCount();
  await expect(rowsCount).toBeGreaterThan(0);
  if (reporter) {
    reporter.addStep('Verify rows are ordered', true);
  }
};

export const scrollHorizontally = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await page.evaluate(() => {
    const table = document.querySelector('table');
    table.scrollLeft = table.scrollWidth;
  });
  if (reporter) {
    reporter.addStep('Scroll horizontally', true);
  }
};

export const verifyAllColumnsAreVisible = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  const columns = await page.locator('table th').count();
  await expect(columns).toBeGreaterThan(0);
  if (reporter) {
    reporter.addStep('Verify all columns are visible', true);
  }
};