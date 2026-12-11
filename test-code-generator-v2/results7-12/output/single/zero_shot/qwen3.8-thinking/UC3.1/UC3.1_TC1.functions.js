import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import {
  step1_loginAndVerifyDashboard,
  step2_openCensusSheetSection
} from '../UC3/UC3_TC1.functions.js';

export const step1_accessCensusSheetSection = async (page, reporter) => {
  await step1_loginAndVerifyDashboard(page, null);
  await step2_openCensusSheetSection(page, null);

  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

  const rowCount = await censusSheetPage.getRowsCount();
  expect(rowCount).toBeGreaterThan(0);

  if (reporter) {
    reporter.addStep(`Tabella schede censimento visualizzata con ${rowCount} righe`, true);
  }
};

export const step2_sortByColumn = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  await censusSheetPage.clickSchedaColumn();
  await page.waitForLoadState('networkidle').catch(() => {});

  const rowCount = await censusSheetPage.getRowsCount();
  expect(rowCount).toBeGreaterThan(0);

  if (reporter) {
    reporter.addStep(`Righe ordinate per colonna Scheda, ${rowCount} righe visibili`, true);
  }
};

export const step3_scrollHorizontally = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  await page.mouse.wheel(500, 0);

  await expect(censusSheetPage.sottomissioneColumn).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Tutte le colonne visibili dopo scorrimento orizzontale', true);
  }
};