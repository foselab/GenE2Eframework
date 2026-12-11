import { expect } from '@playwright/test';

import { accessCensusSheetSection, clickCensusSheetActions } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const selectDeleteOperation = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  if (reporter) {
    reporter.addStep('Seleziona l’operazione di cancellazione di una scheda censimento esistente', true);
  }

  await censusSheetPage.clickAzioneDelete();

  if (reporter) {
    reporter.addStep('Viene richiesta la conferma dell’eliminazione', true);
  }

  await expect(censusSheetPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.cancelDeleteButton).toBeVisible({ timeout: 10000 });
};

export const confirmDeleteOperation = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  if (reporter) {
    reporter.addStep('Conferma l’eliminazione della scheda indicata', true);
  }

  await censusSheetPage.clickConfirmAzioneDelete();

  if (reporter) {
    reporter.addStep('Il sistema elimina la scheda e visualizza un messaggio di conferma', true);
  }

  await expect(censusSheetPage.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.deleteSuccessButton).toBeVisible({ timeout: 10000 });
};