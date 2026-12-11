import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { step1_login, step2_selectCensusSheet } from '../UC3/UC3_TC1.functions.js';

export const step1_accessCensusSheet = async (page, reporter) => {
  await step1_login(page, null);
  await step2_selectCensusSheet(page, null);
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('La lista delle schede censimento è visibile', true);
  }
};

export const step2_selectMultipleActions = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioniButton();
  await expect(censusSheetPage.downloadOption).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.editOption).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.detailOption).toBeVisible({ timeout: 10000 });
  await censusSheetPage.clickAzioneDettaglio();
  await censusSheetPage.waitForDetailPage();
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Il sistema esegue le azioni selezionate correttamente: la scheda dettaglio è stata aperta', true);
  }
};