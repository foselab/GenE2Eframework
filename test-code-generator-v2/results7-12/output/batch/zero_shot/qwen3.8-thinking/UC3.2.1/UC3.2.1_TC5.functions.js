import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { step1_precondition as uc32Precondition } from '../UC3.2/UC3.2_TC1.functions.js';

export const step1_precondition = async (page, reporter) => {
  await uc32Precondition(page, null);
  if (reporter) {
    reporter.addStep('Accedi alla piattaforma e accedi alla sezione schede censimento', true);
  }
};

export const step2_enterLongName = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  const longName = 'A'.repeat(200);
  await censusSheetPage.searchByName(longName);
  if (reporter) {
    reporter.addStep(`Inserito nome lungo (${longName.length} caratteri) e confermata la ricerca`, true);
  }
};

export const step3_verifyResults = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  const rowsCount = await censusSheetPage.getRowsCount();
  if (reporter) {
    reporter.addStep(`Pagina caricata senza problemi, ${rowsCount} righe nella tabella risultati`, true);
  }
};

export const step4_verifyNoTruncation = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  const inputValue = await censusSheetPage.searchInput.inputValue();
  expect(inputValue.length).toBeGreaterThanOrEqual(200);
  if (reporter) {
    reporter.addStep(`Nome visualizzato per intero (${inputValue.length} caratteri), nessun troncamento`, true);
  }
};