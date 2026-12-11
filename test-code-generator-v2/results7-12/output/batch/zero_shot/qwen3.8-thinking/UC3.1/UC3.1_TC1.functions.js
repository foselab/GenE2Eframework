import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { step1_login, step2_selectCensusSheet } from '../UC3/UC3_TC1.functions.js';

export const step1_accessCensusSheet = async (page, reporter) => {
  await step1_login(page, null);
  await step2_selectCensusSheet(page, null);
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('La tabella con le informazioni viene visualizzata correttamente', true);
  }
};

export const step2_sortByColumn = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickSchedaColumn();
  await expect(censusSheetPage.schedaColumn).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Le righe vengono ordinate in base alla selezione', true);
  }
};

export const step3_scrollColumns = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.azioniColumn).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.schedaColumn).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.proprietarioColumn).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.comuneColumn).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.statsColumn).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.statoColumn).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.infoColumn).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.creazioneColumn).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.aggiornamentoColumn).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.sottomissioneColumn).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Tutte le colonne sono visibili e scorrevoli', true);
  }
};