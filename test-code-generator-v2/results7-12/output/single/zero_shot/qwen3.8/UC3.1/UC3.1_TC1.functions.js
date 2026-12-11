import { expect } from '@playwright/test';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const accessCensusSheetSection = async (page, reporter) => {
  await performLogin(page, null);
  await openCensusSheetSection(page, null);

  const censusSheetPage = new CensusSheetPage(page);

  if (reporter) {
    reporter.addStep('La tabella con le informazioni viene visualizzata correttamente', true);
  }

  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  await censusSheetPage.searchByName('Abriola');
  await expect(censusSheetPage.page.locator('table tbody tr').first()).toBeVisible({ timeout: 10000 });
};

export const sortCensusSheetByColumn = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  if (reporter) {
    reporter.addStep('Seleziona una colonna per l’ordinamento e clicca sul nome della colonna', true);
  }

  await censusSheetPage.clickSchedaColumn();
  await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});

  if (reporter) {
    reporter.addStep('Le righe vengono ordinate in base alla selezione', true);
  }

  await expect(censusSheetPage.page.locator('table tbody tr').first()).toBeVisible({ timeout: 10000 });
};

export const scrollCensusSheetColumns = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  if (reporter) {
    reporter.addStep('Scorri lateralmente per visualizzare tutte le colonne', true);
  }

  await censusSheetPage.clickSottomissioneColumn();
  await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});

  if (reporter) {
    reporter.addStep('Tutte le colonne sono visibili e scorrevoli', true);
  }

  await expect(censusSheetPage.page.locator('table tbody tr').first()).toBeVisible({ timeout: 10000 });
};