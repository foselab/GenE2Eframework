import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetAndVerifyList, clickAzioniAndVerifyPalette } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const openDetailPage = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona l’operazione di dettaglio su una scheda esistente', true);
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioniButton();
  await censusSheetPage.clickAzioneDettaglio();
  await censusSheetPage.waitForDetailPage();
};

export const verifyGeneralDataAndHierarchy = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica la presenza dei dati generali dell’area e della gerarchia dei POD e Aree Omogenee', true);
  }
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });
};

export const navigateHierarchy = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Prova a navigare nella gerarchia dei POD e Aree Omogenee', true);
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickFirstPod();
  await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
};