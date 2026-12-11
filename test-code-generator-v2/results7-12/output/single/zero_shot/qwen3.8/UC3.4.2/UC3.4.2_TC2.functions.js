import { expect } from '@playwright/test';

import { accessCensusSheetSection } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const selectDeleteOperation = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  if (reporter) {
    reporter.addStep('Seleziona l’operazione di cancellazione di una scheda censimento esistente', true);
  }

  await censusSheetPage.clickAzioniButton();
  await censusSheetPage.clickAzioneDelete();

  if (reporter) {
    reporter.addStep('Viene richiesta la conferma dell’eliminazione', true);
  }

  await expect(censusSheetPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.cancelDeleteButton).toBeVisible({ timeout: 10000 });
};

export const cancelDeleteOperation = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  if (reporter) {
    reporter.addStep('Annulla l’eliminazione della scheda indicata', true);
  }

  await censusSheetPage.clickCancelAzioneDelete();

  if (reporter) {
    reporter.addStep('L’operazione di eliminazione viene interrotta e la scheda rimane integra', true);
  }

  await expect(censusSheetPage.confirmDeleteButton).not.toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.deleteSuccessMessage).not.toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
};