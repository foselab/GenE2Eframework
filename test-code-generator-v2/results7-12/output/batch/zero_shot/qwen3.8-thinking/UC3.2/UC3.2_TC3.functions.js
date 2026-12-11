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

export const step3_enterInvalidParams = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.searchByName('!@#$%^&*()');
  if (reporter) {
    reporter.addStep('Inseriti parametri di ricerca non validi (caratteri speciali)', true);
  }
};

export const step4_verifyError = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  const rowsCount = await censusSheetPage.getRowsCount();
  expect(rowsCount).toBe(0);
  if (reporter) {
    reporter.addStep('La ricerca non viene eseguita: nessun risultato visualizzato', true);
  }
};