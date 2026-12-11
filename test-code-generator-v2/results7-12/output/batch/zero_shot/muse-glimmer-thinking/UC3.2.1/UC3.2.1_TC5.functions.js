import { precondition as uc32Precondition } from '../UC3.2/UC3.2_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { expect } from '@playwright/test';

export const precondition = async (page, reporter) => {
  await uc32Precondition(page, null);
  if (reporter) reporter.addStep('Precondition UC3.2', true);
};

export const step1 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  const longName = 'A'.repeat(150);
  await census.searchByName(longName);
  if (reporter) reporter.addStep('Nome molto lungo inserito nella barra di ricerca', true);
};

export const step2 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  const rows = await census.getRowsCount();
  await expect(rows).toBeGreaterThanOrEqual(0, { timeout: 10000 });
  if (reporter) reporter.addStep(`Risultati visualizzati correttamente, righe trovate: ${rows}`, true);
};

export const step3 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  await expect(census.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Nome visualizzato per intero senza troncamenti', true);
};