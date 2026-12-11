import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginAndOpenCensusSheet } from '../UC3/UC3_TC1.functions.js';

export const accessCensusSearchSection = async (page, reporter) => {
  await loginAndOpenCensusSheet(page, null);

  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('La barra di ricerca delle schede censimento è visibile', true);
  }
};

export const insertValidSearchParameters = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  await censusSheetPage.searchByName('Abriola');
  await expect(censusSheetPage.searchInput).toHaveValue('Abriola', { timeout: 10000 });

  if (reporter) {
    reporter.addStep('Il nome Abriola è inserito nella barra di ricerca', true);
  }
};

export const executeSearchAndVerifyResults = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  await expect.poll(() => censusSheetPage.getRowsCount(), { timeout: 10000 }).toBeGreaterThan(0);

  if (reporter) {
    reporter.addStep('I risultati della ricerca sono visualizzati nella tabella', true);
  }
};
