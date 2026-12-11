import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetAndVerifyList, clickAzioniAndVerifyPalette } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const attemptDownloadWithoutSelection = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla sezione di download senza selezionare la scheda censimento', true);
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioniButton();
  if (reporter) {
    reporter.addStep('Tenta di avviare il download senza selezione', true);
  }
  await censusSheetPage.clickAzioneDownload();
  await expect(censusSheetPage.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
};