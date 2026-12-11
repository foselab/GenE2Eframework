import { expect } from '@playwright/test';

import { accessCensusSheetSection, clickCensusSheetActions } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const downloadCensusSheet = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  if (reporter) {
    reporter.addStep('Seleziona l’operazione di download della scheda censimento', true);
  }

  const [download] = await Promise.all([
    page.waitForEvent('download', { timeout: 20000 }),
    censusSheetPage.clickAzioneDownload(),
  ]);

  if (reporter) {
    reporter.addStep('Il browser avvia il download', true);
  }

  const suggestedFilename = download.suggestedFilename();
  await expect(suggestedFilename).toBeTruthy();

  if (reporter) {
    reporter.addStep('Attendi la fine del download', true);
  }

  const downloadPath = await download.path();
  await expect(downloadPath).toBeTruthy();

  if (reporter) {
    reporter.addStep('Il file viene scaricato correttamente', true);
  }
};