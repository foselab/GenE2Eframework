import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetAndVerifyList, clickAzioniAndVerifyPalette } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const openReadOnlyDetail = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Apri la pagina di dettaglio di una scheda censimento', true);
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioniButton();
  await censusSheetPage.clickAzioneDettaglio();
  await censusSheetPage.waitForDetailPage();
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
};

export const attemptEditField = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Tenta di modificare un campo dei dati generali dell’area', true);
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.detailAreaNameInput.click();
  await censusSheetPage.detailAreaNameInput.fill('Test');
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
};

export const verifyNoEditOptions = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica che non ci siano opzioni di editing disponibili', true);
  }
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
};