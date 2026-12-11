import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginAndOpenCensusSheet } from '../UC3/UC3_TC1.functions.js';

export const openCensusSheetSection = async (page, reporter) => {
  await loginAndOpenCensusSheet(page, null);

  const censusSheetPage = new CensusSheetPage(page);

  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  await expect.poll(() => censusSheetPage.getRowsCount(), { timeout: 10000 }).toBeGreaterThan(0);

  if (reporter) {
    reporter.addStep('La tabella delle schede censimento è visibile con le righe', true);
  }
};

export const sortCensusSheetByColumn = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  const firstRowBefore = await censusSheetPage.getRowText(0);

  await censusSheetPage.clickSchedaColumn();

  await expect.poll(() => censusSheetPage.getRowText(0), { timeout: 20000 }).not.toBe(firstRowBefore);

  if (reporter) {
    reporter.addStep('L\'ordinamento per la colonna Scheda ha riordinato le righe', true);
  }
};

export const scrollCensusSheetColumns = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  await expect(censusSheetPage.azioniColumn).toBeVisible({ timeout: 10000 });
  await expect.poll(() => censusSheetPage.getRowsCount(), { timeout: 10000 }).toBeGreaterThan(0);

  if (reporter) {
    reporter.addStep('La colonna Azioni e le righe della tabella sono visibili', true);
  }
};
