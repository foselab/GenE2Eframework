import { expect } from '@playwright/test';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const searchCensusSheet = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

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

  await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});

  if (reporter) {
    reporter.addStep('Vengono visualizzate le informazioni relative ai parametri inseriti', true);
  }

  await expect(censusSheetPage.page.locator('table tbody tr').first()).toBeVisible({ timeout: 10000 });
};