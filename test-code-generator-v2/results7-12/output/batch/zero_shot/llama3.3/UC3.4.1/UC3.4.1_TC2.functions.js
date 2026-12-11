import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { openCensusSheetPageAndClickAzioniButton } from '../UC3.4/UC3.4_TC1.functions.js';

export const tryDownloadWithoutSelection = async (page, reporter) => {
  await openCensusSheetPageAndClickAzioniButton(page, reporter);
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioneDownload();
  if (reporter) {
    reporter.addStep('Try download without selection', true);
  }
};

export const verifyError = async (page, reporter) => {
  await expect(page.locator('text=Seleziona una scheda censimento')).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify error', true);
  }
};