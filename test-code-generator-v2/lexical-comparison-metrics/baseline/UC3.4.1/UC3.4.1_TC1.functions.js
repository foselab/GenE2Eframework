import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const downloadCensusSheet = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  const [download] = await Promise.all([
    page.waitForEvent('download', { timeout: 20000 }),
    censusSheetPage.clickAzioneDownload(),
  ]);

  const suggestedFilename = download.suggestedFilename();
  await expect(suggestedFilename).toBeTruthy();

  if (reporter) {
    reporter.addStep(`Il browser ha avviato il download del file "${suggestedFilename}"`, true);
  }

  const downloadPath = await download.path();
  await expect(downloadPath).toBeTruthy();

  if (reporter) {
    reporter.addStep(`Il file "${suggestedFilename}" è stato scaricato correttamente`, true);
  }
};
