import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const runUC3_2_TC1 = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC3', true);
  await accessCensusSheetSection(page, null);

  const census = new CensusSheetPage(page);
  if (reporter) reporter.addStep('Accedi alla sezione di ricerca schede censimento', true);
  await expect(census.searchInput).toBeVisible({ timeout: 10000 });

  const searchName = 'Abriola';
  await census.searchInput.fill(searchName);
  if (reporter) reporter.addStep(`Inserisci parametri di ricerca validi (${searchName})`, true);

  await census.searchInput.press('Enter');
  await page.waitForLoadState('networkidle').catch(() => {});
  if (reporter) reporter.addStep('Esegui la ricerca', true);

  await expect(census.searchInput).toBeVisible({ timeout: 10000 });
  const has = await census.hasResults();
  await expect(has).toBeTruthy();
  if (reporter) reporter.addStep('Vengono visualizzate le informazioni relative ai parametri inseriti', true);
};