import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { openCensusSheetPageAndClickAzioniButton } from '../UC3.4/UC3.4_TC1.functions.js';

export const openCensusSheetPageAndClickDettaglioButton = async (page, reporter) => {
  await openCensusSheetPageAndClickAzioniButton(page, null);
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioneDettaglio();
  if (reporter) {
    reporter.addStep('Open census sheet page and click dettaglio button', true);
  }
};

export const verifyErrorForNonExistingNode = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.detailReadOnlyMessage).not.toBeVisible({ timeout: 10000 });
  await expect(page).toHaveURL(/error/, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify error for non-existing node', true);
  }
};

export const verifyNoDataForNonExistingNode = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.detailGeneralDataHeading).not.toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify no data for non-existing node', true);
  }
};