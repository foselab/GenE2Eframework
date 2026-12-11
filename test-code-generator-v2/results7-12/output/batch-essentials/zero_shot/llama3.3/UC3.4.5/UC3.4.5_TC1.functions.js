import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { openCensusSheetPageAndClickAzioniButton } from '../UC3.4/UC3.4_TC1.functions.js';

export const openCensusSheetPageAndClickDettaglioButton = async (page, reporter) => {
  await openCensusSheetPageAndClickAzioniButton(page, null);
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioneDettaglio();
  if (reporter) {
    reporter.addStep('Open census sheet page and click dettaglio button', true);
  }
};

export const verifyDetailPage = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify detail page', true);
  }
};

export const verifyGeneralDataAndHierarchy = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify general data and hierarchy', true);
  }
};

export const navigateHierarchy = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickFirstPod();
  await expect(censusSheetPage.detailPodTree.locator('.jstree-node')).toHaveCount(1, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Navigate hierarchy', true);
  }
};