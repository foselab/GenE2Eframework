import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { step1_precondition as uc32Precondition } from '../UC3.2/UC3.2_TC1.functions.js';

export const step1_precondition = async (page, reporter) => {
  await uc32Precondition(page, null);
  if (reporter) {
    reporter.addStep('Accedi alla piattaforma e accedi alla sezione schede censimento', true);
  }
};

export const step2_enterValidName = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.searchByName('Abriola');
  if (reporter) {
    reporter.addStep('Inserito nome valido (Abriola) e confermata la ricerca', true);
  }
};

export const step3_verifyResults = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  const hasResults = await censusSheetPage.hasResults();
  expect(hasResults).toBe(true);
  const rowsCount = await censusSheetPage.getRowsCount();
  expect(rowsCount).toBeGreaterThan(0);
  if (reporter) {
    reporter.addStep(`Risultati visualizzati: ${rowsCount} righe`, true);
  }
};

export const step4_viewDetails = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioneDettaglio();
  await censusSheetPage.waitForDetailPage();
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Dettagli scheda visualizzati con informazioni complete e corrette', true);
  }
};