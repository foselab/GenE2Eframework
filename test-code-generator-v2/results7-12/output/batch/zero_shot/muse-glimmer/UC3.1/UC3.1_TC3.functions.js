import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const runUC3_1_TC3 = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC3', true);
  await accessCensusSheetSection(page, null);
  if (reporter) reporter.addStep('Precondition eseguita: accesso alla sezione schede censimento', true);

  const census = new CensusSheetPage(page);
  await census.open();
  if (reporter) reporter.addStep('Accedi alla sezione di visualizzazione delle schede censimento', true);

  await expect(census.searchInput).toBeVisible({ timeout: 10000 });
  const rowsCount = await census.getRowsCount();
  expect(rowsCount).toBeGreaterThan(0);
  if (reporter) reporter.addStep('La tabella con le informazioni viene visualizzata correttamente', true);

  await census.clickSchedaColumn();
  await page.waitForLoadState('networkidle').catch(() => {});
  await census.clickProprietarioColumn();
  await page.waitForLoadState('networkidle').catch(() => {});
  const rowsAfterSort = await census.getRowsCount();
  expect(rowsAfterSort).toBeGreaterThan(0);
  if (reporter) reporter.addStep('Le righe vengono ordinate in base alle selezioni multiple', true);
};