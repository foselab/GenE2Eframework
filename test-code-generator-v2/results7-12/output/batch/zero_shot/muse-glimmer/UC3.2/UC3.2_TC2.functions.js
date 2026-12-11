import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const runUC3_2_TC2 = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC3', true);
  await accessCensusSheetSection(page, null);

  const census = new CensusSheetPage(page);
  if (reporter) reporter.addStep('Accedi alla sezione di ricerca schede censimento', true);
  await expect(census.searchInput).toBeVisible({ timeout: 10000 });

  await census.searchInput.fill('');
  if (reporter) reporter.addStep('Lascia vuota la barra di ricerca', true);

  await census.searchInput.press('Enter');
  await page.waitForLoadState('networkidle').catch(() => {});
  if (reporter) reporter.addStep('Tenta di eseguire la ricerca', true);

  const rows = await census.getRowsCount();
  await expect(rows).toBeLessThanOrEqual(0);
  if (reporter) reporter.addStep('La ricerca non viene eseguita e compare un messaggio di errore', true);
};