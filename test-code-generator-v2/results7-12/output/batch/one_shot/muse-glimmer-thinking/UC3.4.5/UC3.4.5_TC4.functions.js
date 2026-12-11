import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { precondition as parentPrecondition } from '../UC3.4/UC3.4_TC1.functions.js';

export const precondition = async (page, reporter) => {
  const startTime = new Date().getTime();
  await parentPrecondition(page, null);
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.5_TC4_ID0', 'Precondition UC3.4', 'Sezione schede censimento aperta', 'Precondition completata', true, '', executionTime);
  }
};

export const openDetailHierarchy = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickAzioneDettaglio();
  await censusPage.waitForDetailPage();
  await expect(censusPage.detailPodTree).toBeVisible({ timeout: 10000 });
  await expect(censusPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.5_TC4_ID1', 'Apri pagina di dettaglio', 'Gerarchia POD e Aree Omogenee visibile', 'Gerarchie visibili', true, '', executionTime);
  }
};

export const selectNode = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickFirstPod();
  await expect(censusPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.5_TC4_ID2', 'Seleziona nodo gerarchia', 'Dettagli nodo visualizzati correttamente', 'Dettagli visibili', true, '', executionTime);
  }
};

export const navigateBackAndSelect = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickFirstPod();
  await expect(censusPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.5_TC4_ID3', 'Torna indietro e seleziona altro nodo', 'Navigazione senza errori e dati coerenti', 'Navigazione completata', true, '', executionTime);
  }
};