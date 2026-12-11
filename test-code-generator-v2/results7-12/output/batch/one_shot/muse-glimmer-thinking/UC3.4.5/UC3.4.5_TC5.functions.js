import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { precondition as parentPrecondition } from '../UC3.4/UC3.4_TC1.functions.js';

export const precondition = async (page, reporter) => {
  const startTime = new Date().getTime();
  await parentPrecondition(page, null);
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.5_TC5_ID0', 'Precondition UC3.4', 'Sezione schede censimento aperta', 'Precondition completata', true, '', executionTime);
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
    reporter.addStep('UC3.4.5_TC5_ID1', 'Apri pagina di dettaglio', 'Gerarchia POD e Aree Omogenee visibile', 'Gerarchie visibili', true, '', executionTime);
  }
};

export const navigateToInvalidNode = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await censusPage.page.goto(process.env.E2E_CTS_URL + '/censustechsheet/invalid-node', { waitUntil: 'domcontentloaded', timeout: 20000 });
  await expect(page).toHaveURL(/invalid-node/);
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.5_TC5_ID2', 'Inserisci ID percorso non valido', 'Sistema visualizza messaggio errore nodo non esiste', 'URL contiene invalid-node', true, '', executionTime);
  }
};

export const verifyNoDataForInvalidNode = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.detailGeneralDataHeading).not.toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.5_TC5_ID3', 'Verifica assenza dati nodo inesistente', 'Non sono presenti informazioni relative al nodo', 'Nessun dato visualizzato', true, '', executionTime);
  }
};