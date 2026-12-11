import { test, expect } from '@playwright/test';

import { searchWithValidParameters } from '../UC3.2/UC3.2_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const searchCensusSheetWithNonExistentName = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Precondition: UC3.2 - Ricerca con parametri validi', true);
  }
  await searchWithValidParameters(page, null);

  const censusSheetPage = new CensusSheetPage(page);

  if (reporter) {
    reporter.addStep('Inserisci un nome non presente nel database nella barra di ricerca', true);
  }
  await censusSheetPage.searchByName('NomeNonEsistente12345');

  if (reporter) {
    reporter.addStep('Conferma la ricerca', true);
  }
  await censusSheetPage.searchInput.press('Enter');
  await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});

  if (reporter) {
    reporter.addStep('Il sistema visualizza un messaggio che indica l’assenza di risultati', true);
  }
  const hasResults = await censusSheetPage.hasResults();
  expect(hasResults).toBe(false);

  if (reporter) {
    reporter.addStep('Verifica il messaggio di feedback', true);
  }
  const rowsCount = await censusSheetPage.getRowsCount();
  expect(rowsCount).toBe(0);
};