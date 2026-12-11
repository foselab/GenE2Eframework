import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginAndOpenCensusSheet } from '../UC3/UC3_TC1.functions.js';

export const openCensusSheetSection = async (page, reporter) => {
  await loginAndOpenCensusSheet(page, null);

  const censusSheetPage = new CensusSheetPage(page);

  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  await expect.poll(() => censusSheetPage.getRowsCount(), { timeout: 10000 }).toBeGreaterThan(0);

  if (reporter) {
    reporter.addStep('La lista delle schede censimento è visibile', true);
  }
};

export const openActionsPalette = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  await censusSheetPage.clickAzioniButton();

  await expect(censusSheetPage.downloadOption).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.deleteOption).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.detailOption).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('La palette delle operazioni della scheda è visualizzata', true);
  }
};
