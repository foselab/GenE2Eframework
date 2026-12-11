import { precondition as uc34Precondition } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { expect } from '@playwright/test';

export const precondition = async (page, reporter) => {
  await uc34Precondition(page, null);
  if (reporter) reporter.addStep('Precondition UC3.4 eseguita', true);
};

export const step1 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  await census.searchByName('ZZZNonEsistente12345');
  const rows = await census.getRowsCount();
  await expect(rows).toBe(0);
  if (reporter) reporter.addStep('Nessuna scheda trovata per nome non esistente', true);
};

export const step2 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  await expect(census.deleteOption).not.toBeVisible({ timeout: 10000 });
  await expect(census.confirmDeleteButton).not.toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Operazione di eliminazione fallita, scheda non presente', true);
};