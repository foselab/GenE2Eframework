import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { step1_accessCensusSheet } from '../UC3.4/UC3.4_TC1.functions.js';

export const step1_precondition = async (page, reporter) => {
  await step1_accessCensusSheet(page, null);
  if (reporter) {
    reporter.addStep('Precondizione UC3.4 soddisfatta: lista schede censimento visibile', true);
  }
};

export const step2_accessDownloadWithoutSelection = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.downloadOption).not.toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('L\'opzione di download non è disponibile senza selezione della scheda', true);
  }
};

export const step3_tryDownloadWithoutSelection = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.downloadOption).not.toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Il sistema non avvia il download e la pagina resta invariata', true);
  }
};