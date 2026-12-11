import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { openCensusSheetPageAndClickAzioniButton } from '../UC3.4/UC3.4_TC1.functions.js';

export const downloadCensusSheet = async (page, reporter) => {
  await openCensusSheetPageAndClickAzioniButton(page, reporter);
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioneDownload();
  if (reporter) {
    reporter.addStep('Download census sheet', true);
  }
};

export const verifyDownload = async (page, reporter) => {
  await page.waitForEvent('download');
  if (reporter) {
    reporter.addStep('Verify download', true);
  }
};