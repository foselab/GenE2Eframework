import { openCensusSheetPage, verifyCensusSheetPageOpened } from '../UC3/UC3_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

export const clickAzioniButton = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioniButton();
  if (reporter) {
    reporter.addStep('Click azioni button', true);
  }
};

export const verifyAzioniPalette = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.actionDropdown).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify azioni palette', true);
  }
};