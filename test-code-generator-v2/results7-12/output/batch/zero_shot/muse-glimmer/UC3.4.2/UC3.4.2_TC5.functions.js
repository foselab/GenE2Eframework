import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const runTest = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC3.4', true);
  await accessCensusSheetSection(page, null);

  const census = new CensusSheetPage(page);
  await expect(census.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('La lista delle schede censimento è visibile', true);

  if (reporter) reporter.addStep('Seleziona l’operazione di cancellazione di una scheda censimento esistente', true);
  await census.clickAzioneDelete();
  await expect(census.confirmDeleteButton).toBeVisible({ timeout: 10000 });
  await expect(census.cancelDeleteButton).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Il messaggio di conferma è chiaro e comprensibile', true);

  if (reporter) reporter.addStep('Conferma l’eliminazione della scheda indicata', true);
  await census.clickConfirmAzioneDelete();
  await expect(census.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
  await expect(census.deleteSuccessButton).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Il sistema visualizza un messaggio di conferma dell’avvenuta eliminazione in modo chiaro e utente-friendly', true);

  await census.clickDeleteSuccessButton();
};