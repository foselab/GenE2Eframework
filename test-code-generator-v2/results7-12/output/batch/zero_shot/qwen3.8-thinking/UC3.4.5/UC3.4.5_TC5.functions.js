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

export const step2_openDetailAndVerifyHierarchy = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioneDettaglio();
  await censusSheetPage.waitForDetailPage();
  await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('La gerarchia dei POD e Aree Omogenee è visibile', true);
  }
};

export const step3_navigateToInvalidNode = async (page, reporter) => {
  const invalidUrl = `${process.env.E2E_CTS_URL}/censustechsheet/nonexistent-node-99999`;
  await page.goto(invalidUrl, { waitUntil: 'domcontentloaded', timeout: 20000 });
  await expect(page.locator('body')).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Navigazione a un nodo non esistente eseguita', true);
  }
};

export const step4_verifyNoDataForNonExistentNode = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.detailPodTree).not.toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.detailGeneralDataHeading).not.toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Non sono presenti informazioni relative al nodo inesistente', true);
  }
};