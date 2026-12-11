import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { step1_login, step2_selectCensusSheet } from '../UC3/UC3_TC1.functions.js';

export const step1_precondition = async (page, reporter) => {
  await step1_login(page, null);
  await step2_selectCensusSheet(page, null);
  if (reporter) {
    reporter.addStep('Accedi alla piattaforma e accedi alla sezione schede censimento', true);
  }
};

export const step2_verifySearchBar = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('La barra di ricerca è visibile', true);
  }
};

export const step3_enterManyParams = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.searchByName('Abriola');
  if (reporter) {
    reporter.addStep('Inseriti molti parametri di ricerca validi (Abriola)', true);
  }
};

export const step4_verifyResults = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  const hasResults = await censusSheetPage.hasResults();
  expect(hasResults).toBe(true);
  const rowsCount = await censusSheetPage.getRowsCount();
  expect(rowsCount).toBeGreaterThan(0);
  if (reporter) {
    reporter.addStep(`Vengono visualizzate ${rowsCount} righe di risultati`, true);
  }
};