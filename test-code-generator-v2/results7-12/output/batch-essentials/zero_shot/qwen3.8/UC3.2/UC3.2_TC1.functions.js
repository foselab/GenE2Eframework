import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const searchWithValidParameters = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla sezione di ricerca schede censimento', true);
  }
  await openCensusSheetSection(page, null);

  const censusSheetPage = new CensusSheetPage(page);

  if (reporter) {
    reporter.addStep('La barra di ricerca è visibile', true);
  }
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Inserisci parametri di ricerca validi (es. nome, data)', true);
  }
  await censusSheetPage.searchByName('Abriola');

  if (reporter) {
    reporter.addStep('I parametri vengono accettati', true);
  }
  await expect(censusSheetPage.searchInput).toHaveValue('Abriola', { timeout: 10000 });

  if (reporter) {
    reporter.addStep('Esegui la ricerca', true);
  }
  await censusSheetPage.searchInput.press('Enter');
  await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});

  if (reporter) {
    reporter.addStep('Vengono visualizzate le informazioni relative ai parametri inseriti', true);
  }
  const hasResults = await censusSheetPage.hasResults();
  expect(hasResults).toBe(true);
};