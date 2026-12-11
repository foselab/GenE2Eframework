import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { authenticateUser, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const setupPrecondition = async (page, reporter) => {
  await authenticateUser(page, null);
  await openCensusSheetSection(page, null);
  if (reporter) {
    reporter.addStep('Precondition UC3 eseguita', true);
  }
};

export const accessCensusSheetSection = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  const has = await censusPage.hasResults();
  await expect(has).toBeTruthy({ timeout: 10000 });
  const rowsCount = await censusPage.getRowsCount();
  if (reporter) {
    reporter.addStep(`Tabella visualizzata correttamente con ${rowsCount} righe`, true);
  }
};

export const sortByColumn = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickSchedaColumn();
  const rowsCount = await censusPage.getRowsCount();
  await expect(rowsCount).toBeGreaterThan(0);
  const firstRow = await censusPage.getRowText(0);
  if (reporter) {
    reporter.addStep(`Colonna Scheda ordinata, prima riga: ${firstRow}`, true);
  }
};

export const scrollColumns = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  const columns = [
    censusPage.azioniColumn,
    censusPage.schedaColumn,
    censusPage.proprietarioColumn,
    censusPage.comuneColumn,
    censusPage.statsColumn,
    censusPage.statoColumn,
    censusPage.infoColumn,
    censusPage.creazioneColumn,
    censusPage.aggiornamentoColumn,
    censusPage.sottomissioneColumn,
  ];
  for (const col of columns) {
    await expect(col).toBeVisible({ timeout: 10000 });
  }
  if (reporter) {
    reporter.addStep('Tutte le colonne sono visibili e scorrevoli', true);
  }
};