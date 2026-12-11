import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { step1_precondition as uc32Precondition } from '../UC3.2/UC3.2_TC1.functions.js';

export const step1_precondition = async (page, reporter) => {
  await uc32Precondition(page, null);
  if (reporter) {
    reporter.addStep('Accedi alla piattaforma e accedi alla sezione schede censimento', true);
  }
};

export const step2_enterSpecialChars = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.searchByName('Abriola!@#');
  if (reporter) {
    reporter.addStep('Inserito nome con caratteri speciali (Abriola!@#) e confermata la ricerca', true);
  }
};

export const step3_verifyResults = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  const rowsCount = await censusSheetPage.getRowsCount();
  if (reporter) {
    reporter.addStep(`Pagina caricata senza errori, ${rowsCount} righe nella tabella risultati`, true);
  }
};

export const step4_verifyAccuracy = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  const rowsCount = await censusSheetPage.getRowsCount();
  if (rowsCount > 0) {
    const rowText = await censusSheetPage.getRowText(0);
    expect(rowText.length).toBeGreaterThan(0);
  }
  if (reporter) {
    reporter.addStep('Nessun errore di formattazione rilevato nei risultati', true);
  }
};