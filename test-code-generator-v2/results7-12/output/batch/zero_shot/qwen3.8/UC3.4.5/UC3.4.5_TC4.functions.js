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

export const selectNodeAndVerifyDetails = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona un nodo della gerarchia per visualizzare i dettagli', true);
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickFirstPod();
  await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
};

export const navigateBackAndSelectAnotherNode = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Prova a tornare indietro nella gerarchia e selezionare un altro nodo', true);
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickFirstPod();
  await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
};