import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { step1_accessCensusSheetSection } from '../UC3.4/UC3.4_TC1.functions.js';

export const step1_precondition = async (page, reporter) => {
  await step1_accessCensusSheetSection(page, null);

  if (reporter) {
    reporter.addStep('Precondizione UC3.4 soddisfatta: lista schede censimento accessibile', true);
  }
};

export const step2_selectDeleteOperation = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  await censusSheetPage.clickAzioniButton();
  await censusSheetPage.clickAzioneDelete();

  await expect(censusSheetPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Conferma eliminazione richiesta: dialog di conferma visibile', true);
  }
};

export const step3_cancelDeletion = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  const rowsBefore = await censusSheetPage.getRowsCount();

  await censusSheetPage.clickCancelAzioneDelete();

  await censusSheetPage.hasResults();
  const rowsAfter = await censusSheetPage.getRowsCount();
  expect(rowsAfter).toBe(rowsBefore);

  if (reporter) {
    reporter.addStep(`Eliminazione annullata: ${rowsAfter} righe ancora presenti nella tabella`, true);
  }
};