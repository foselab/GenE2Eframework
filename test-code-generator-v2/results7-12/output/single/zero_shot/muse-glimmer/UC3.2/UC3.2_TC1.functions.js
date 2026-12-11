import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { preconditionUC1, clickCensusSheetMenu } from '../UC3/UC3_TC1.functions.js';

export const preconditionUC3 = async (page, reporter) => {
  await preconditionUC1(page, reporter);
  await clickCensusSheetMenu(page, reporter);
};

export const accessSearchSection = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.open();
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Accedi alla sezione di ricerca schede censimento', true);
  }
};

export const insertSearchParams = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  const name = 'Abriola';
  await censusSheetPage.searchInput.fill(name);
  await expect(censusSheetPage.searchInput).toHaveValue(name, { timeout: 10000 });
  if (reporter) {
    reporter.addStep(`Inserisci parametri di ricerca validi (${name})`, true);
  }
};

export const executeSearch = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.searchInput.press('Enter');
  await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});
  const has = await censusSheetPage.hasResults();
  await expect(has).toBeTruthy();
  if (reporter) {
    reporter.addStep('Esegui la ricerca', true);
  }
};