import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { precondition as parentPrecondition } from '../UC3.4/UC3.4_TC1.functions.js';

export const precondition = async (page, reporter) => {
  const startTime = new Date().getTime();
  await parentPrecondition(page, null);
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.2_TC2_ID0', 'Precondition UC3.4', 'Sezione schede censimento aperta', 'Precondition completata', true, '', executionTime);
  }
};

export const selectDeleteOperation = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickAzioneDelete();
  await expect(censusPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.2_TC2_ID1', 'Seleziona operazione di cancellazione', 'Viene richiesta la conferma dell eliminazione', 'Conferma visibile', true, '', executionTime);
  }
};

export const cancelDeletion = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickCancelAzioneDelete();
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  const count = await censusPage.getRowsCount();
  await expect(count).toBeGreaterThan(0);
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.2_TC2_ID2', 'Annulla eliminazione scheda', 'Operazione interrotta e scheda rimane integra', `Righe presenti: ${count}`, true, '', executionTime);
  }
};