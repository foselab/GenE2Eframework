import { test, expect } from '@playwright/test';

import { searchWithValidParameters } from '../UC3.2/UC3.2_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const searchCensusSheetByNameWithValidResults = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Precondition: UC3.2 - Ricerca con parametri validi', true);
  }
  await searchWithValidParameters(page, null);

  const censusSheetPage = new CensusSheetPage(page);

  if (reporter) {
    reporter.addStep('Inserisci un nome valido nella barra di ricerca', true);
  }
  await censusSheetPage.searchByName('Abriola');

  if (reporter) {
    reporter.addStep('Conferma la ricerca', true);
  }
  await censusSheetPage.searchInput.press('Enter');
  await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});

  if (reporter) {
    reporter.addStep('I risultati della ricerca vengono visualizzati', true);
  }
  const hasResults = await censusSheetPage.hasResults();
  expect(hasResults).toBe(true);

  if (reporter) {
    reporter.addStep('Visualizza i dettagli delle schede censimento trovate', true);
  }
  await censusSheetPage.clickAzioneDettaglio();
  await censusSheetPage.waitForDetailPage();

  if (reporter) {
    reporter.addStep('Le informazioni sono complete e corrette', true);
  }
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
};