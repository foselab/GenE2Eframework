import { precondition as parentPrecondition } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { expect } from '@playwright/test';

let lastDownload = null;

export const precondition = async (page, reporter) => {
  await parentPrecondition(page, null);
  if (reporter) reporter.addStep('Precondition UC3.4 eseguita', true);
};

export const step1 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    census.clickAzioneDownload()
  ]);
  lastDownload = download;
  await expect(download.suggestedFilename()).not.toBe('', { timeout: 10000 });
  if (reporter) reporter.addStep('Operazione di download selezionata, browser avvia download', true);
};

export const step2 = async (page, reporter) => {
  await expect(lastDownload.suggestedFilename()).not.toBe('', { timeout: 10000 });
  const filePath = await lastDownload.path();
  await expect(filePath).not.toBeNull();
  if (reporter) reporter.addStep('File scaricato correttamente', true);
};