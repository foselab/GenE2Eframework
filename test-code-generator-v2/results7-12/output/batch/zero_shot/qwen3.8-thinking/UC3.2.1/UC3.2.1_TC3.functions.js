import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { step1_precondition as uc32Precondition } from '../UC3.2/UC3.2_TC1.functions.js';

export const step1_precondition = async (page, reporter) => {
  await uc32Precondition(page, null);
  if (reporter) {
    reporter.addStep('Accedi alla piattaforma e accedi alla sezione schede censimento', true);
  }
};

export const step2_confirmEmptySearch = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.searchByName('');
  if (reporter) {
    reporter.addStep('Confermata la ricerca con campo nome vuoto', true);
  }
};

export const step3_verifyErrorMessage = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  const hasResults = await censusSheetPage.hasResults();
  expect(hasResults).toBe(false);
  if (reporter) {
    reporter.addStep('Il sistema non ha navigato a una pagina di risultati: campo obbligatorio non soddisfatto', true);
  }
};

export const step4_enterValidNameAndSearch = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.searchByName('Abriola');
  const hasResults = await censusSheetPage.hasResults();
  expect(hasResults).toBe(true);
  const rowsCount = await censusSheetPage.getRowsCount();
  expect(rowsCount).toBeGreaterThan(0);
  if (reporter) {
    reporter.addStep(`Ricerca con nome valido completata: ${rowsCount} risultati visualizzati`, true);
  }
};