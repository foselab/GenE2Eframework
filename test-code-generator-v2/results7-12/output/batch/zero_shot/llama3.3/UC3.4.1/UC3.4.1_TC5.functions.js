import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { openCensusSheetPageAndClickAzioniButton } from '../UC3.4/UC3.4_TC1.functions.js';

export const interruptDownload = async (page, reporter) => {
  await openCensusSheetPageAndClickAzioniButton(page, reporter);
  const censusSheetPage = new CensusSheetPage(page);
  await Promise.all([page.waitForEvent('download'), censusSheetPage.clickAzioneDownload()]);
  await page.evaluate(() => {
    // Simulate interrupting the download
    window.stop();
  });
  if (reporter) {
    reporter.addStep('Interrupt download', true);
  }
};

export const verifyInterruptedDownload = async (page, reporter) => {
  await expect(page.locator('text=Download interrotto')).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify interrupted download', true);
  }
};