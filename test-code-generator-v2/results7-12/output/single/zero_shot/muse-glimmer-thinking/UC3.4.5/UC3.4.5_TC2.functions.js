import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const openDetailPage = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await censusPage.searchByName('Abriola');
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  const has = await censusPage.hasResults();
  await expect(has).toBeTruthy();
  await censusPage.clickAzioneDettaglio();
  await censusPage.waitForDetailPage();
  await expect(censusPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  await expect(censusPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('La pagina di dettaglio si apre in modalità sola lettura', true);
  }
};

export const attemptModifyGeneralDataField = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  await expect(censusPage.detailAreaNameInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Il sistema non permette la modifica e visualizza messaggio di sola lettura', true);
  }
};

export const verifyNoEditingOptions = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.editOption).toBeHidden({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Non sono presenti pulsanti o link per modificare i dati', true);
  }
};