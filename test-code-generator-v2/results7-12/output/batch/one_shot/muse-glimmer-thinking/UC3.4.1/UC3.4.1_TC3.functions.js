import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { precondition as parentPrecondition } from '../UC3.4/UC3.4_TC1.functions.js';

export const precondition = async (page, reporter) => {
  const startTime = new Date().getTime();
  await parentPrecondition(page, null);
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.1_TC3_ID0', 'Precondition UC3.4', 'Sezione schede censimento aperta', 'Precondition completata', true, '', executionTime);
  }
};

export const selectLongNameSheet = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await censusPage.searchByName('AbriolaVeryLongNameThatExceedsNormalLengthForTestingPurposes');
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.1_TC3_ID1', 'Seleziona la scheda censimento con un nome molto lungo', 'Il sistema accetta il nome del file', 'Ricerca eseguita', true, '', executionTime);
  }
};

export const startDownload = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickAzioniButton();
  await expect(censusPage.downloadOption).toBeVisible({ timeout: 10000 });
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    censusPage.clickAzioneDownload()
  ]);
  const filename = await download.suggestedFilename();
  await expect(filename.length).toBeGreaterThan(0);
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.1_TC3_ID2', 'Avvia il download', 'Il file viene scaricato senza problemi', `File: ${filename}`, true, '', executionTime);
  }
};