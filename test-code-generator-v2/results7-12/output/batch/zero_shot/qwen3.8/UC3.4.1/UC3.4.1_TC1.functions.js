import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetAndVerifyList, clickAzioniAndVerifyPalette } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const downloadCensusSheet = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona l’operazione di download della scheda censimento', true);
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioniButton();
  const [download] = await Promise.all([
    page.waitForEvent('download', { timeout: 20000 }),
    censusSheetPage.clickAzioneDownload()
  ]);
  const filePath = await download.path();
  if (reporter) {
    reporter.addStep('Attendi la fine del download', true);
  }
  await expect(filePath).toBeTruthy();
};