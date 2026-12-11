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

export const step2_selectDelete = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioneDelete();
  await expect(censusSheetPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('La conferma dell\'eliminazione è stata richiesta', true);
  }
};

export const step3_confirmDelete = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickConfirmAzioneDelete();
  await expect(censusSheetPage.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Il sistema ha eliminato la scheda e visualizzato il messaggio di conferma', true);
  }
};