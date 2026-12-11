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

export const verifyReadOnlyMode = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify read-only mode', true);
  }
};

export const tryToModifyField = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.detailAreaNameInput).not.toBeEditable({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Try to modify field', true);
  }
};

export const verifyNoEditOptions = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.editOption).not.toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify no edit options', true);
  }
};