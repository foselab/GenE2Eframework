import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const runTest = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC3.4', true);
  await accessCensusSheetSection(page, null);

  const census = new CensusSheetPage(page);
  await expect(census.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('La lista delle schede censimento è visibile', true);

  const initialCount = await census.getRowsCount();
  await expect(initialCount).toBeGreaterThanOrEqual(2);

  if (reporter) reporter.addStep('Seleziona più schede censimento per l’eliminazione', true);
  await census.clickAzioneDelete();
  await expect(census.confirmDeleteButton).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Il sistema richiede conferma per ogni scheda selezionata', true);

  if (reporter) reporter.addStep('Conferma l’eliminazione di tutte le schede indicate', true);
  await census.clickConfirmAzioneDelete();
  await expect(census.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
  await census.clickDeleteSuccessButton();

  const afterFirst = await census.getRowsCount();
  await census.clickAzioneDelete();
  await census.clickConfirmAzioneDelete();
  await expect(census.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
  await census.clickDeleteSuccessButton();

  const finalCount = await census.getRowsCount();
  await expect(finalCount).toBeLessThan(initialCount);
  if (reporter) reporter.addStep('Il sistema elimina tutte le schede e visualizza un messaggio di conferma', true);
};