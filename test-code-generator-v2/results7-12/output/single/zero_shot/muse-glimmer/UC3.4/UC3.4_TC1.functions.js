import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { preconditionUC1, clickCensusSheetMenu } from '../UC3/UC3_TC1.functions.js';

export const preconditionUC3 = async (page, reporter) => {
  await preconditionUC1(page, reporter);
  await clickCensusSheetMenu(page, reporter);
  if (reporter) {
    reporter.addStep('Precondizione UC3 eseguita: autenticazione e apertura sezione schede censimento', true);
  }
};

export const verifyListVisible = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await expect(page).toHaveURL(/censustechsheet/, { timeout: 10000 });
  await expect(censusPage.page.locator('table tbody tr').first()).toBeVisible({ timeout: 10000 });
  const rows = await censusPage.getRowsCount();
  if (reporter) {
    reporter.addStep(`Lista delle schede censimento è visibile con ${rows} righe`, true);
  }
};

export const clickActionButtonAndVerifyPalette = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickAzioniButton();
  await expect(censusPage.downloadOption).toBeVisible({ timeout: 10000 });
  await expect(censusPage.deleteOption).toBeVisible({ timeout: 10000 });
  await expect(censusPage.editOption).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Palette di operazioni disponibili visualizzata dopo click sul tasto azioni', true);
  }
};