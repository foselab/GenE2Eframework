import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { step1_accessCensusSheet, step2_clickActions } from '../UC3.4/UC3.4_TC1.functions.js';

export const step1_precondition = async (page, reporter) => {
  await step1_accessCensusSheet(page, null);
  await step2_clickActions(page, null);
  if (reporter) {
    reporter.addStep('Precondizione UC3.4 soddisfatta: lista schede e azioni disponibili visibili', true);
  }
};

export const step2_openDetailReadOnly = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioneDettaglio();
  await censusSheetPage.waitForDetailPage();
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('La pagina di dettaglio si apre in modalità sola lettura', true);
  }
};

export const step3_attemptModification = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.detailAreaNameInput).toBeDisabled({ timeout: 10000 });
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Il sistema non permette la modifica: campo disabilitato e messaggio sola lettura visibile', true);
  }
};

export const step4_verifyNoEditingOptions = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.detailAreaNameInput).toBeDisabled({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Non sono presenti opzioni di editing: la pagina resta in sola lettura', true);
  }
};