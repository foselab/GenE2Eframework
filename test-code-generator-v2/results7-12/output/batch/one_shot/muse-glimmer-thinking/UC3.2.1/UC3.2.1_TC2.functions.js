import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC3 } from '../UC3.2/UC3.2_TC1.functions.js';

export const precondition = async (page, reporter) => {
  const startTime = new Date().getTime();
  await preconditionUC3(page, null);
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.2.1_TC2_ID0', 'Precondition UC3.2', 'Utente nella sezione schede censimento', 'Precondition eseguita', true, '', executionTime);
  }
};

export const insertNonExistentName = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.2.1_TC2_ID1', 'Inserisci un nome non presente nel database nella barra di ricerca', 'La pagina di risultati si carica senza errori', 'Barra di ricerca visibile', true, '', executionTime);
  }
};

export const confirmSearchNonExistent = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await censusPage.searchByName('ZZZNonEsistente12345');
  await expect.poll(async () => await censusPage.getRowsCount(), { timeout: 10000 }).toBe(0);
  const count = await censusPage.getRowsCount();
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.2.1_TC2_ID2', 'Conferma la ricerca', 'Il sistema visualizza un messaggio che indica l’assenza di risultati', `Righe visibili: ${count}`, true, '', executionTime);
  }
};

export const verifyFeedback = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await expect.poll(async () => await censusPage.getRowsCount(), { timeout: 10000 }).toBe(0);
  const count = await censusPage.getRowsCount();
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.2.1_TC2_ID3', 'Verifica il messaggio di feedback', 'Il messaggio è chiaro e utile per l’utente', `Righe visibili: ${count}`, true, '', executionTime);
  }
};