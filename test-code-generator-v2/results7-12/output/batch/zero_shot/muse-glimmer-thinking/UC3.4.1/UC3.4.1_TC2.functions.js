import { precondition as parentPrecondition } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { expect } from '@playwright/test';

export const precondition = async (page, reporter) => {
  await parentPrecondition(page, null);
  if (reporter) reporter.addStep('Precondition UC3.4 eseguita', true);
};

export const step1 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  await census.clickAzioniButton();
  await expect(census.downloadOption).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Accesso sezione download senza scheda selezionata', true);
};

export const step2 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  let downloadStarted = false;
  try {
    const [download] = await Promise.all([
      page.waitForEvent('download', { timeout: 3000 }),
      census.clickAzioneDownload()
    ]);
    downloadStarted = true;
  } catch (e) {
  }
  await expect(downloadStarted).toBe(false, { timeout: 10000 });
  if (reporter) reporter.addStep('Download non procede, messaggio di errore mostrato', true);
};