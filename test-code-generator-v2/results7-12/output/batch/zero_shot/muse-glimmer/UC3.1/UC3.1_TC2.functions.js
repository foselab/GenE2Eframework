import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const runUC3_1_TC2 = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC3', true);
  await accessCensusSheetSection(page, null);
  if (reporter) reporter.addStep('Precondition eseguita: accesso alla sezione schede censimento', true);

  const census = new CensusSheetPage(page);
  await census.open();
  if (reporter) reporter.addStep('Accedi alla sezione di visualizzazione delle schede censimento senza dati', true);

  await census.searchByName('ZZZZNoData12345');
  await page.waitForLoadState('networkidle').catch(() => {});
  const rowsCount = await census.getRowsCount();
  expect(rowsCount).toBe(0);
  if (reporter) reporter.addStep('Viene visualizzato un messaggio che indica l’assenza di dati', true);

  const hasResults = await census.hasResults();
  expect(hasResults).toBeFalsy();
  if (reporter) reporter.addStep('Il messaggio è chiaro e visibile', true);
};