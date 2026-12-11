import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetAndVerifyList, clickAzioniAndVerifyPalette } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const openDetailAndVerifyHierarchy = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Apri la pagina di dettaglio di una scheda censimento', true);
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioniButton();
  await censusSheetPage.clickAzioneDettaglio();
  await censusSheetPage.waitForDetailPage();
  await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });
};

export const navigateToInvalidNode = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Inserisci manualmente un ID o percorso non valido nella URL per accedere a un nodo non esistente', true);
  }
  const censusSheetPage = new CensusSheetPage(page);
  await page.goto(process.env.E2E_CTS_URL + '/invalid-node-id', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
};

export const verifyNoDataForInvalidNode = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica che non ci siano dati visualizzati relativi al nodo inesistente', true);
  }
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
};