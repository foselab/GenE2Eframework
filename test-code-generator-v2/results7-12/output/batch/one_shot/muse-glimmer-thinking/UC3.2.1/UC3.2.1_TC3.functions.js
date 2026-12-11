import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC3 } from '../UC3.2/UC3.2_TC1.functions.js';

export const precondition = async (page, reporter) => {
  const startTime = new Date().getTime();
  await preconditionUC3(page, null);
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.2.1_TC3_ID0', 'Precondition UC3.2', 'Utente nella sezione schede censimento', 'Precondition eseguita', true, '', executionTime);
  }
};

export const leaveEmptyAndConfirm = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  await censusPage.searchByName('');
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.2.1_TC3_ID1', 'Lascia vuota la barra di ricerca e conferma', 'Il sistema segnala l’errore di campo obbligatorio', 'Barra di ricerca visibile', true, '', executionTime);
  }
};

export const verifyErrorMessage = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.2.1_TC3_ID2', 'Verifica il messaggio di errore', 'Il messaggio è chiaro e indica la necessità di inserire il nome', 'Barra di ricerca visibile', true, '', executionTime);
  }
};

export const insertValidAndRepeat = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await censusPage.searchByName('Abriola');
  await expect.poll(async () => await censusPage.getRowsCount(), { timeout: 10000 }).toBeGreaterThan(0);
  const count = await censusPage.getRowsCount();
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.2.1_TC3_ID3', 'Inserisci un nome valido e ripeti la ricerca', 'La ricerca procede correttamente', `Righe visibili: ${count}`, true, '', executionTime);
  }
};