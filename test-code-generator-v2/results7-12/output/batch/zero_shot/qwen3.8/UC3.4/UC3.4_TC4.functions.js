import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const openCensusSheetAndVerifyList = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla sezione delle schede censimento', true);
  }
  await openCensusSheetSection(page, null);

  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  await censusSheetPage.searchByName('Abriola');
  await expect(censusSheetPage.page.locator('table tbody tr').first()).toBeVisible({ timeout: 10000 });
};

export const selectMultipleActionsAndVerify = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona più azioni sulla stessa scheda censimento', true);
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioniButton();
  await expect(censusSheetPage.downloadOption).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.editOption).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.detailOption).toBeVisible({ timeout: 10000 });
  await censusSheetPage.clickAzioneEdit();
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
};