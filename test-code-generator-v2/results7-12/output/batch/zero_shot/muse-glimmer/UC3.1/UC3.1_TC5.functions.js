import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const runUC3_1_TC5 = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC3', true);
  await accessCensusSheetSection(page, null);
  if (reporter) reporter.addStep('Precondition eseguita: accesso alla sezione schede censimento', true);

  const census = new CensusSheetPage(page);
  await census.open();
  if (reporter) reporter.addStep('Accedi alla sezione di visualizzazione delle schede censimento', true);

  await expect(census.searchInput).toBeVisible({ timeout: 10000 });
  const rowsBefore = await census.getRowsCount();
  expect(rowsBefore).toBeGreaterThan(0);
  if (reporter) reporter.addStep('La tabella con le informazioni viene visualizzata correttamente', true);

  await census.searchByName('Abriola');
  await page.waitForLoadState('networkidle').catch(() => {});
  const hasResults = await census.hasResults();
  expect(hasResults).toBeTruthy();
  const rowsAfter = await census.getRowsCount();
  expect(rowsAfter).toBeGreaterThan(0);
  if (reporter) reporter.addStep('I risultati della ricerca vengono visualizzati correttamente', true);
};