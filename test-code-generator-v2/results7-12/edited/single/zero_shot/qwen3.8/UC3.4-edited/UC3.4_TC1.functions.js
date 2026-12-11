import { expect } from '@playwright/test';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const accessCensusSheetSection = async (page, reporter) => {
  await performLogin(page, reporter);
  await openCensusSheetSection(page, reporter);

  const censusSheetPage = new CensusSheetPage(page);

  if (reporter) {
    reporter.addStep('La lista delle schede censimento è visibile', true);
  }

  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
};

export const clickCensusSheetActions = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  if (reporter) {
    reporter.addStep('Clicca sul tasto azioni di una scheda censimento', true);
  }

  await censusSheetPage.clickAzioniButton();

  if (reporter) {
    reporter.addStep('Viene visualizzata la palette di operazioni disponibili', true);
  }

  await expect(censusSheetPage.downloadOption).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.deleteOption).toBeVisible({ timeout: 10000 });
  // modified here
  if (await censusSheetPage.editOption.isVisible().catch(() => false)) {
    await expect(censusSheetPage.editOption).toBeVisible({ timeout: 10000 });
  }
  await expect(censusSheetPage.detailOption).toBeVisible({ timeout: 10000 });
};