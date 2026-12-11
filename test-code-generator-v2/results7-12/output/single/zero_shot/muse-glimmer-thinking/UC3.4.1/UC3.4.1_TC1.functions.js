import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const downloadCensusSheet = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);

  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });

  await censusPage.clickAzioniButton();
  await expect(censusPage.downloadOption).toBeVisible({ timeout: 10000 });

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    censusPage.clickAzioneDownload()
  ]);

  if (reporter) {
    reporter.addStep('Operazione di download selezionata, browser avvia il download', true);
  }

  const fileName = download.suggestedFilename();
  await expect(fileName).toBeTruthy({ timeout: 10000 });

  const filePath = await download.path();
  await expect(filePath).toBeTruthy({ timeout: 10000 });

  if (reporter) {
    reporter.addStep(`File scaricato correttamente: ${fileName}`, true);
  }
};