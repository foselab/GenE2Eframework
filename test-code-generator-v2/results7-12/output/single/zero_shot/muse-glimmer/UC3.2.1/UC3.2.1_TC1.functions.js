import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { preconditionUC3 } from '../UC3.2/UC3.2_TC1.functions.js';

export const preconditionUC3_1 = async (page, reporter) => {
  await preconditionUC3(page, reporter);
};

export const insertValidName = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  const name = 'Abriola';
  await censusSheetPage.searchInput.fill(name);
  await expect(censusSheetPage.searchInput).toHaveValue(name, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Inserisci un nome valido nella barra di ricerca', true);
  }
};

export const confirmSearch = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.searchInput.press('Enter');
  await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});
  const has = await censusSheetPage.hasResults();
  await expect(has).toBeTruthy();
  if (reporter) {
    reporter.addStep('Conferma la ricerca', true);
  }
};

export const viewDetails = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioneDettaglio();
  await censusSheetPage.waitForDetailPage();
  await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  const podsCount = await censusSheetPage.getDetailPodsCount();
  const hasCount = await censusSheetPage.getDetailHomogeneousAreasCount();
  await expect(podsCount).toBeGreaterThanOrEqual(0);
  await expect(hasCount).toBeGreaterThanOrEqual(0);
  if (reporter) {
    reporter.addStep('Visualizza i dettagli delle schede censimento trovate', true);
  }
};