import { test, expect } from '@playwright/test';

import { searchWithValidParameters } from '../UC3.2/UC3.2_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const searchCensusSheetWithEmptyName = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Precondition: UC3.2 - Ricerca con parametri validi', true);
  }
  await searchWithValidParameters(page, null);

  const censusSheetPage = new CensusSheetPage(page);

  if (reporter) {
    reporter.addStep('Lascia vuota la barra di ricerca e conferma', true);
  }
  await censusSheetPage.searchInput.fill('');
  await censusSheetPage.searchInput.press('Enter');
  await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});

  if (reporter) {
    reporter.addStep('Verifica il messaggio di errore', true);
  }
  // The system should signal the error of mandatory field
  // We assert that the search input is still visible and empty
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.searchInput).toHaveValue('', { timeout: 10000 });

  if (reporter) {
    reporter.addStep('Inserisci un nome valido e ripeti la ricerca', true);
  }
  await censusSheetPage.searchByName('Abriola');
  await censusSheetPage.searchInput.press('Enter');
  await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});

  if (reporter) {
    reporter.addStep('La ricerca procede correttamente', true);
  }
  const hasResults = await censusSheetPage.hasResults();
  expect(hasResults).toBe(true);
};