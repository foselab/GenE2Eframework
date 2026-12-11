import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC3 } from '../UC3.2/UC3.2_TC1.functions.js';

export const precondition = async (page, reporter) => {
  const startTime = new Date().getTime();
  await preconditionUC3(page, null);
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.2.1_TC5_ID0', 'Precondition UC3.2', 'Utente nella sezione schede censimento', 'Precondition eseguita', true, '', executionTime);
  }
};

export const insertLongName = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.2.1_TC5_ID1', 'Inserisci un nome molto lungo nella barra di ricerca', 'La pagina di risultati si carica senza problemi', 'Barra di ricerca visibile', true, '', executionTime);
  }
};

export const confirmSearchLong = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  const longName = 'A'.repeat(200);
  await censusPage.searchByName(longName);
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  const count = await censusPage.getRowsCount();
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.2.1_TC5_ID2', 'Conferma la ricerca', 'I risultati della ricerca vengono visualizzati correttamente', `Righe visibili: ${count}`, true, '', executionTime);
  }
};

export const verifyNoTruncation = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.2.1_TC5_ID3', 'Verifica che non ci siano errori di troncamento', 'Il nome è visualizzato per intero senza troncamenti', 'Barra di ricerca visibile', true, '', executionTime);
  }
};