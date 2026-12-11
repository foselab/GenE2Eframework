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

export const step2_selectDetail = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioneDettaglio();
  await censusSheetPage.waitForDetailPage();
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('La pagina di dettaglio si apre correttamente', true);
  }
};

export const step3_verifyGeneralDataAndHierarchy = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Dati generali, gerarchia POD e Aree Omogenee visualizzati correttamente', true);
  }
};

export const step4_navigateHierarchy = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickFirstPod();
  await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Navigazione nella gerarchia dei POD e Aree Omogenee avvenuta senza errori', true);
  }
};