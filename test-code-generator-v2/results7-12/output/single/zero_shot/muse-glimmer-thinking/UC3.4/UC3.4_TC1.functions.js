import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { authenticateUser, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const preconditionUC3 = async (page, reporter) => {
  await authenticateUser(page, null);
  await openCensusSheetSection(page, null);
};

export const verifyCensusSheetListVisible = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  const has = await censusPage.hasResults();
  await expect(has).toBeTruthy();
  if (reporter) {
    reporter.addStep('La lista delle schede censimento è visibile', true);
  }
};

export const clickActionsAndVerifyPalette = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickAzioniButton();
  await expect(censusPage.downloadOption).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Viene visualizzata la palette di operazioni disponibili', true);
  }
};