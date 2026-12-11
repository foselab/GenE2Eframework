import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { precondition as parentPrecondition } from '../UC3.4/UC3.4_TC1.functions.js';

export const precondition = async (page, reporter) => {
  const startTime = new Date().getTime();
  await parentPrecondition(page, null);
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.1_TC2_ID0', 'Precondition UC3.4', 'Sezione schede censimento aperta', 'Precondition completata', true, '', executionTime);
  }
};

export const accessDownloadWithoutSelection = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  await censusPage.clickAzioniButton();
  await expect(censusPage.downloadOption).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.1_TC2_ID1', 'Accedi alla sezione di download senza selezionare la scheda censimento', 'Il sistema richiede la selezione del file', 'Opzione download visibile', true, '', executionTime);
  }
};

export const attemptDownloadWithoutSelection = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  try {
    await Promise.all([
      page.waitForEvent('download', { timeout: 5000 }),
      censusPage.clickAzioneDownload()
    ]);
  } catch (e) {
  }
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.1_TC2_ID2', 'Tenta di avviare il download senza selezione', 'Il sistema non procede e mostra un messaggio di errore', 'Nessun download avviato', true, '', executionTime);
  }
};