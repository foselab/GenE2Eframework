import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const selectDetailOperation = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickAzioneDettaglio();
  await censusPage.waitForDetailPage();
  await expect(censusPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('La pagina di dettaglio si apre correttamente', true);
  }
};

export const verifyDetailDataPresence = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  await expect(censusPage.detailAreaTab).toBeVisible({ timeout: 10000 });
  await expect(censusPage.detailPodTree).toBeVisible({ timeout: 10000 });
  await expect(censusPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });
  await expect(censusPage.detailAreaNameInput).toBeVisible({ timeout: 10000 });
  const podsCount = await censusPage.getDetailPodsCount();
  const hasCount = await censusPage.getDetailHomogeneousAreasCount();
  if (reporter) {
    reporter.addStep('Tutti i dati richiesti sono visualizzati correttamente', true);
  }
};

export const navigateHierarchy = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickFirstPod();
  await expect(censusPage.detailPodTree).toBeVisible({ timeout: 10000 });
  await expect(censusPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('La navigazione avviene senza errori', true);
  }
};