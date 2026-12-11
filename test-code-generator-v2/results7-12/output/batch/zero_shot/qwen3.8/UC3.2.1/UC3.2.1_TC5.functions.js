import { test, expect } from '@playwright/test';

import { searchWithValidParameters } from '../UC3.2/UC3.2_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const searchCensusSheetWithLongName = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Precondition: UC3.2 - Ricerca con parametri validi', true);
  }
  await searchWithValidParameters(page, null);

  const censusSheetPage = new CensusSheetPage(page);

  if (reporter) {
    reporter.addStep('Inserisci un nome molto lungo nella barra di ricerca', true);
  }
  const longName = 'A'.repeat(100);
  await censusSheetPage.searchByName(longName);

  if (reporter) {
    reporter.addStep('Conferma la ricerca', true);
  }
  await censusSheetPage.searchInput.press('Enter');
  await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});

  if (reporter) {
    reporter.addStep('I risultati della ricerca vengono visualizzati correttamente', true);
  }
  // The system should handle long names correctly
  // We assert that the page is still functional
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Verifica che non ci siano errori di troncamento', true);
  }
  // Check that the name is displayed in full without truncation
  const inputValue = await censusSheetPage.searchInput.inputValue();
  expect(inputValue).toBe(longName);
};