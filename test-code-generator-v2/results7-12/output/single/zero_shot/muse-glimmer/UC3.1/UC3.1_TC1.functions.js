import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { preconditionUC1, clickCensusSheetMenu } from '../UC3/UC3_TC1.functions.js';

export const preconditionUC3 = async (page, reporter) => {
  await preconditionUC1(page, null);
  await clickCensusSheetMenu(page, null);
  if (reporter) {
    reporter.addStep('Precondition UC3', true);
  }
};

export const accessCensusSheetSection = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await expect(page).toHaveURL(/censustechsheet/, { timeout: 10000 });
  const has = await censusPage.hasResults();
  expect(has).toBeTruthy();
  if (reporter) {
    reporter.addStep('Accedi alla sezione di visualizzazione delle schede censimento', true);
  }
};

export const sortByColumn = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickSchedaColumn();
  await page.waitForLoadState('networkidle').catch(() => {});
  const rows = await censusPage.getRowsCount();
  expect(rows).toBeGreaterThan(0);
  if (reporter) {
    reporter.addStep('Seleziona una colonna per l’ordinamento e clicca sul nome della colonna', true);
  }
};

export const scrollColumns = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.azioniColumn).toBeVisible({ timeout: 10000 });
  await censusPage.aggiornamentoColumn.scrollIntoViewIfNeeded();
  await expect(censusPage.aggiornamentoColumn).toBeVisible({ timeout: 10000 });
  await expect(censusPage.sottomissioneColumn).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Scorri lateralmente per visualizzare tutte le colonne', true);
  }
};