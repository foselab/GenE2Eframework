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

export const verifyDetailPageWithMissingData = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.detailGeneralDataHeading).not.toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify detail page with missing data', true);
  }
};

export const verifyMessageForMissingData = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.detailReadOnlyMessage).toContainText('Dati non disponibili', { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify message for missing data', true);
  }
};

export const verifyOptionsToAddMissingData = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.editOption).not.toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify options to add missing data', true);
  }
};