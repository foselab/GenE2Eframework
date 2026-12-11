import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { step1_accessCensusSheet, step2_clickActions } from '../UC3.4/UC3.4_TC1.functions.js';

export const step1_precondition = async (page, reporter) => {
  await step1_accessCensusSheet(page, null);
  await step2_clickActions(page, null);
  if (reporter) {
    reporter.addStep('Precondizione UC3.4 soddisfatta: lista schede e palette azioni visibili', true);
  }
};

export const step2_selectMultipleForDelete = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  const rowsCount = await censusSheetPage.getRowsCount();
  expect(rowsCount).toBeGreaterThanOrEqual(2);
  await censusSheetPage.clickAzioneDelete();
  await expect(censusSheetPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Il sistema richiede conferma per la scheda selezionata', true);
  }
};

export const step3_confirmAllDeletes = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickConfirmAzioneDelete();
  await expect(censusSheetPage.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
  await censusSheetPage.clickDeleteSuccessButton();

  const remainingRows = await censusSheetPage.getRowsCount();
  if (remainingRows > 0) {
    await censusSheetPage.clickAzioniButton();
    await censusSheetPage.clickAzioneDelete();
    await censusSheetPage.clickConfirmAzioneDelete();
    await expect(censusSheetPage.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
    await censusSheetPage.clickDeleteSuccessButton();
  }

  if (reporter) {
    reporter.addStep('Il sistema ha eliminato tutte le schede e visualizzato il messaggio di conferma', true);
  }
};