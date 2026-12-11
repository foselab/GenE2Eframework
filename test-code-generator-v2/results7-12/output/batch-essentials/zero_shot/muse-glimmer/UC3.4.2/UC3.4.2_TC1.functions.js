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
  if (reporter) reporter.addStep('Viene richiesta la conferma dell’eliminazione', true);

  if (reporter) reporter.addStep('Conferma l’eliminazione della scheda indicata', true);
  await census.clickConfirmAzioneDelete();
  await expect(census.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Il sistema elimina la scheda e visualizza un messaggio di conferma', true);

  await census.clickDeleteSuccessButton();
};