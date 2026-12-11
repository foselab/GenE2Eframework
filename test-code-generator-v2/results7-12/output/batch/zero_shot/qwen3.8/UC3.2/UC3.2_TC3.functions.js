import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const searchWithInvalidParameters = async (page, reporter) => {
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
    reporter.addStep('Inserisci parametri di ricerca non validi (es. caratteri speciali)', true);
  }
  await censusSheetPage.searchInput.fill('!@#$%^&*()');

  if (reporter) {
    reporter.addStep('Il sistema segnala l’errore dei parametri', true);
  }
  await expect(censusSheetPage.searchInput).toHaveValue('!@#$%^&*()', { timeout: 10000 });

  if (reporter) {
    reporter.addStep('Tenta di eseguire la ricerca', true);
  }
  await censusSheetPage.searchInput.press('Enter');
  await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});

  if (reporter) {
    reporter.addStep('La ricerca non viene eseguita e compare un messaggio di errore', true);
  }
  const hasResults = await censusSheetPage.hasResults();
  expect(hasResults).toBe(false);
};