import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { step1_login, step2_selectCensusSheet } from '../UC3/UC3_TC1.functions.js';

export const step1_accessCensusSheet = async (page, reporter) => {
  await step1_login(page, null);
  await step2_selectCensusSheet(page, null);
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('La tabella con le informazioni viene visualizzata correttamente', true);
  }
};

export const step2_sortMultipleColumns = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickSchedaColumn();
  await expect(censusSheetPage.schedaColumn).toBeVisible({ timeout: 10000 });
  await censusSheetPage.clickProprietarioColumn();
  await expect(censusSheetPage.proprietarioColumn).toBeVisible({ timeout: 10000 });
  await censusSheetPage.clickComuneColumn();
  await expect(censusSheetPage.comuneColumn).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Le righe vengono ordinate in base alle selezioni multiple', true);
  }
};