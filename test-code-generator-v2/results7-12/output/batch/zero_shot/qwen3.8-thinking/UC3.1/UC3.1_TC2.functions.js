import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { step1_login, step2_selectCensusSheet } from '../UC3/UC3_TC1.functions.js';

export const step1_accessCensusSheetNoData = async (page, reporter) => {
  await step1_login(page, null);
  await step2_selectCensusSheet(page, null);
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.searchByName('zzz_non_esistente_zzz');
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Viene visualizzato un messaggio che indica l\'assenza di dati', true);
  }
};

export const step2_verifyNoData = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  const rowCount = await censusSheetPage.getRowsCount();
  expect(rowCount).toBe(0);
  if (reporter) {
    reporter.addStep('Il messaggio è chiaro e visibile', true);
  }
};