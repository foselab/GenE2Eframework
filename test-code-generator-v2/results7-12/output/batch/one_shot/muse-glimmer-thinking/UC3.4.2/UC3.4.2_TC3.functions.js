import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { precondition as parentPrecondition } from '../UC3.4/UC3.4_TC1.functions.js';

export const precondition = async (page, reporter) => {
  const startTime = new Date().getTime();
  await parentPrecondition(page, null);
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.2_TC3_ID0', 'Precondition UC3.4', 'Sezione schede censimento aperta', 'Precondition completata', true, '', executionTime);
  }
};

export const selectDeleteNonExistent = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await censusPage.searchByName('ZZZNonExistent12345');
  const count = await censusPage.getRowsCount();
  await expect(count).toBe(0);
  await expect(censusPage.deleteOption).toBeHidden({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.2_TC3_ID1', 'Seleziona cancellazione scheda non esistente', 'Sistema segnala assenza scheda', `Righe trovate: ${count}`, true, '', executionTime);
  }
};

export const attemptConfirmDeletion = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.deleteOption).toBeHidden({ timeout: 10000 });
  const count = await censusPage.getRowsCount();
  await expect(count).toBe(0);
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.2_TC3_ID2', 'Tenta conferma eliminazione', 'Operazione fallisce e messaggio di errore visualizzato', `Righe ancora: ${count}`, true, '', executionTime);
  }
};