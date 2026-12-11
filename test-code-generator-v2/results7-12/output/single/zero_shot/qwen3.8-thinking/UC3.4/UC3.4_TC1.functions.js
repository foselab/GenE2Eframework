import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import {
  step1_loginAndVerifyDashboard,
  step2_openCensusSheetSection
} from '../UC3/UC3_TC1.functions.js';

export const step1_accessCensusSheetSection = async (page, reporter) => {
  await step1_loginAndVerifyDashboard(page, null);
  await step2_openCensusSheetSection(page, null);

  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.hasResults();
  const rowsCount = await censusSheetPage.getRowsCount();
  expect(rowsCount).toBeGreaterThan(0);

  if (reporter) {
    reporter.addStep(`Lista delle schede censimento visibile con ${rowsCount} righe`, true);
  }
};

export const step2_clickActionsButton = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioniButton();

  await expect(censusSheetPage.downloadOption).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.editOption).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.deleteOption).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Palette di operazioni disponibili visualizzata correttamente (download, modifica, elimina)', true);
  }
};