import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { openCensusSheetPageAndClickAzioniButton } from '../UC3.4/UC3.4_TC1.functions.js';

export const cancelDeleteCensusSheet = async (page, reporter) => {
  await openCensusSheetPageAndClickAzioniButton(page, reporter);
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioneDelete();
  await censusSheetPage.clickCancelAzioneDelete();
  if (reporter) {
    reporter.addStep('Cancel delete census sheet', true);
  }
};

export const verifyCensusSheetStillExists = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.getRowsCount()).toBeGreaterThan(0, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify census sheet still exists', true);
  }
};