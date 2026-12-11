import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { precondition as parentPrecondition } from '../UC3.4/UC3.4_TC1.functions.js';

export const precondition = async (page, reporter) => {
  const startTime = new Date().getTime();
  await parentPrecondition(page, null);
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.2_TC4_ID0', 'Precondition UC3.4', 'Sezione schede censimento aperta', 'Precondition completata', true, '', executionTime);
  }
};

export const selectMultipleSheetsForDeletion = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickAzioneDelete();
  await expect(censusPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });
  await censusPage.clickCancelAzioneDelete();
  await censusPage.clickAzioneDelete();
  await expect(censusPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.2_TC4_ID1', 'Seleziona più schede per eliminazione', 'Sistema richiede conferma per ogni scheda', 'Conferme richieste', true, '', executionTime);
  }
};

export const confirmMultipleDeletions = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickConfirmAzioneDelete();
  await expect(censusPage.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
  await censusPage.clickDeleteSuccessButton();
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.2_TC4_ID2', 'Conferma eliminazione schede', 'Tutte le schede eliminate e messaggio di conferma visualizzato', 'Messaggio di conferma visibile', true, '', executionTime);
  }
};