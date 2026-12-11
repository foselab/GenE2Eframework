import { openCensusSheetPage, verifyCensusSheetPageOpened } from '../UC3/UC3_TC1.functions.js';

import { clickAzioniButton, verifyAzioniPalette } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

export const clickDownloadButton = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await clickAzioniButton(page, null);
  await censusSheetPage.clickAzioneDownload();
  if (reporter) {
    reporter.addStep('Click download button', true);
  }
};

export const verifyDownloadStarted = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.page).toHaveURL(/censustechsheet\/download/, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify download started', true);
  }
};

export const verifyDownloadCompleted = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await page.waitForEvent('download');
  if (reporter) {
    reporter.addStep('Verify download completed', true);
  }
};