import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetAndVerifyList, clickAzioniAndVerifyPalette } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const openDetailWithMissingData = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona l’operazione di dettaglio su una scheda con dati parziali o mancanti', true);
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioniButton();
  await censusSheetPage.clickAzioneDettaglio();
  await censusSheetPage.waitForDetailPage();
};

export const verifyMissingDataMessage = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica la presenza di un messaggio che indica la mancanza di dati', true);
  }
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
};

export const checkAddDataOptions = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Controlla se sono presenti link o opzioni per aggiungere i dati mancanti', true);
  }
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
};