import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { step1_precondition as uc32Precondition } from '../UC3.2/UC3.2_TC1.functions.js';

export const step1_precondition = async (page, reporter) => {
  await uc32Precondition(page, null);
  if (reporter) {
    reporter.addStep('Accedi alla piattaforma e accedi alla sezione schede censimento', true);
  }
};

export const step2_enterNonExistentName = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.searchByName('ZZZZNONEXISTENT99999');
  if (reporter) {
    reporter.addStep('Inserito nome non esistente (ZZZZNONEXISTENT99999) e confermata la ricerca', true);
  }
};

export const step3_verifyNoResults = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  const hasResults = await censusSheetPage.hasResults();
  expect(hasResults).toBe(false);
  const rowsCount = await censusSheetPage.getRowsCount();
  expect(rowsCount).toBe(0);
  if (reporter) {
    reporter.addStep('Nessun risultato trovato per il nome inserito', true);
  }
};

export const step4_verifyFeedback = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  const rowsCount = await censusSheetPage.getRowsCount();
  expect(rowsCount).toBe(0);
  if (reporter) {
    reporter.addStep('Il sistema segnala l\'assenza di risultati: tabella vuota, barra di ricerca ancora accessibile', true);
  }
};