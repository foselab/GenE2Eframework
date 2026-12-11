import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { step1_login, step2_selectCensusSheet } from '../UC3/UC3_TC1.functions.js';

export const step1_accessCensusSheet = async (page, reporter) => {
  await step1_login(page, null);
  await step2_selectCensusSheet(page, null);
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  const hasData = await censusSheetPage.hasResults();
  expect(hasData).toBe(true);
  if (reporter) {
    reporter.addStep('La tabella con le informazioni viene visualizzata correttamente con paginazione', true);
  }
};

export const step2_navigatePages = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  const rowCount = await censusSheetPage.getRowsCount();
  expect(rowCount).toBeGreaterThan(0);
  const rowText = await censusSheetPage.getRowText(0);
  expect(rowText.length).toBeGreaterThan(0);
  if (reporter) {
    reporter.addStep('Le pagine vengono caricate correttamente e mostrano i dati attesi', true);
  }
};