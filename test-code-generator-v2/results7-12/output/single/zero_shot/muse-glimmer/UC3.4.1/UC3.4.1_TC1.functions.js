import { expect } from '@playwright/test';

import fs from 'fs';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { preconditionUC3 } from '../UC3.4/UC3.4_TC1.functions.js';

export const preconditionUC3_1 = async (page, reporter) => {
  await preconditionUC3(page, reporter);
  if (reporter) {
    reporter.addStep('Precondizione UC3.4 eseguita', true);
  }
};

export const selectDownloadOperation = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    censusPage.clickAzioneDownload()
  ]);
  const filename = download.suggestedFilename();
  await expect(filename).not.toBe('');
  if (reporter) {
    reporter.addStep(`Operazione di download selezionata, download avviato: ${filename}`, true);
  }
  return download;
};

export const waitDownloadComplete = async (page, reporter, download) => {
  const filename = download.suggestedFilename();
  const filePath = await download.path();
  const exists = filePath ? fs.existsSync(filePath) : false;
  await expect(exists).toBeTruthy();
  if (reporter) {
    reporter.addStep(`Download completato correttamente: ${filename}`, true);
  }
};