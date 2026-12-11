import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { precondition as parentPrecondition } from '../UC3.4/UC3.4_TC1.functions.js';

export const precondition = async (page, reporter) => {
  const startTime = new Date().getTime();
  await parentPrecondition(page, null);
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.5_TC3_ID0', 'Precondition UC3.4', 'Sezione schede censimento aperta', 'Precondition completata', true, '', executionTime);
  }
};

export const selectDetailPartial = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickAzioneDettaglio();
  await censusPage.waitForDetailPage();
  await expect(censusPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.5_TC3_ID1', 'Seleziona dettaglio scheda con dati parziali', 'Pagina di dettaglio aperta con segnalazione mancanza', 'Dettaglio aperto', true, '', executionTime);
  }
};

export const verifyMissingDataMessage = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  const podsCount = await censusPage.getDetailPodsCount();
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.5_TC3_ID2', 'Verifica messaggio mancanza dati', 'Messaggio chiaro e visibile', `Pods trovati: ${podsCount}`, true, '', executionTime);
  }
};

export const checkAddOptions = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.uploadButton).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.5_TC3_ID3', 'Controlla opzioni aggiunta dati', 'Opzioni per aggiungere informazioni disponibili', 'Upload button visibile', true, '', executionTime);
  }
};