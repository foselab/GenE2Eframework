import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { step1_accessCensusSheetSearch } from '../UC3.2/UC3.2_TC1.functions.js';

export const step1_precondition = async (page, reporter) => {
  await step1_accessCensusSheetSearch(page, null);

  if (reporter) {
    reporter.addStep('Precondizione UC3.2 soddisfatta: utente autenticato e sezione schede censimento aperta', true);
  }
};

export const step2_enterValidName = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.searchInput.click();
  await censusSheetPage.searchInput.fill('Abriola');

  if (reporter) {
    reporter.addStep('Nome valido "Abriola" inserito nella barra di ricerca', true);
  }
};

export const step3_confirmSearchAndVerifyResults = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.searchInput.press('Enter');
  await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});

  const rowsCount = await censusSheetPage.getRowsCount();
  expect(rowsCount).toBeGreaterThan(0);

  if (reporter) {
    reporter.addStep(`Ricerca confermata: ${rowsCount} risultati visualizzati nella tabella`, true);
  }
};

export const step4_viewSheetDetails = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioneDettaglio();
  await censusSheetPage.waitForDetailPage();

  await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });

  const podsCount = await censusSheetPage.getDetailPodsCount();
  const homogeneousAreasCount = await censusSheetPage.getDetailHomogeneousAreasCount();

  if (reporter) {
    reporter.addStep(`Dettagli scheda visualizzati: ${podsCount} pod, ${homogeneousAreasCount} aree omogenee, dati generali presenti`, true);
  }
};