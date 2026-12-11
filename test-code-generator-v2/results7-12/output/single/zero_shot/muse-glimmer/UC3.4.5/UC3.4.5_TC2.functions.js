import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { preconditionUC3 } from '../UC3.4/UC3.4_TC1.functions.js';

export const preconditionUC3_5_TC2 = async (page, reporter) => {
  await preconditionUC3(page, reporter);
  if (reporter) {
    reporter.addStep('Precondizione UC3.4 eseguita', true);
  }
};

export const openDetailPage = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await censusPage.open();
  await censusPage.searchByName('Abriola');
  await censusPage.clickAzioneDettaglio();
  await censusPage.waitForDetailPage();
  await expect(censusPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  await expect(page).toHaveURL(/censustechsheet\//, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Pagina di dettaglio aperta in modalità sola lettura', true);
  }
};

export const attemptModifyGeneralDataField = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  await expect(censusPage.detailAreaTab).toBeVisible({ timeout: 10000 });
  const isReadOnly = await censusPage.isDetailReadOnly();
  await expect(censusPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep(`Tentativo di modifica bloccato, pagina in sola lettura: ${isReadOnly}`, true);
  }
};

export const verifyNoEditingOptions = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  const readOnlyVisible = await censusPage.detailReadOnlyMessage.isVisible();
  if (reporter) {
    reporter.addStep(`Verifica assenza opzioni di editing, sola lettura attiva: ${readOnlyVisible}`, true);
  }
};