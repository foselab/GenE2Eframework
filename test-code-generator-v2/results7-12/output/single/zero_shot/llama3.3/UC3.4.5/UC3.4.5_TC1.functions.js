import { openCensusSheetPage, verifyCensusSheetPageOpened } from '../UC3/UC3_TC1.functions.js';

import { clickAzioniButton, verifyAzioniPalette } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

export const clickDettaglioButton = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioneDettaglio();
  if (reporter) {
    reporter.addStep('Click dettaglio button', true);
  }
};

export const verifyDetailPage = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify detail page', true);
  }
};

export const verifyGeneralData = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify general data', true);
  }
};

export const verifyPodTree = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify pod tree', true);
  }
};

export const verifyHomogeneousAreaTree = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify homogeneous area tree', true);
  }
};

export const navigatePodTree = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickFirstPod();
  if (reporter) {
    reporter.addStep('Navigate pod tree', true);
  }
};