import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { step1_accessCensusSheet } from '../UC3.4/UC3.4_TC1.functions.js';

export const step1_precondition = async (page, reporter) => {
  await step1_accessCensusSheet(page, null);
  if (reporter) {
    reporter.addStep('Precondizione UC3.4 soddisfatta: lista schede censimento visibile', true);
  }
};

export const step2_searchNonExistent = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.searchByName('SCHEDA_NON_ESISTENTE_12345');
  const hasResults = await censusSheetPage.hasResults();
  expect(hasResults).toBe(false);
  if (reporter) {
    reporter.addStep('Il sistema segnala che la scheda non è presente: nessun risultato trovato', true);
  }
};

export const step3_tryConfirmDelete = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.deleteOption).not.toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('L\'operazione fallisce: l\'opzione di eliminazione non è disponibile per una scheda assente', true);
  }
};