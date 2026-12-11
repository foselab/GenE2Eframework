import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { openCensusSheetSection } from '../UC3.4/UC3.4_TC1.functions.js';

export const openCensusSheetAndSelectDetail = async (page, reporter) => {
  await openCensusSheetSection(page, null);

  const censusSheetPage = new CensusSheetPage(page);

  await censusSheetPage.clickAzioniButton();
  await censusSheetPage.clickAzioneDettaglio();

  await expect(page).toHaveURL(/censustechsheet\//, { timeout: 60000 });
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 60000 });

  if (reporter) {
    reporter.addStep('La pagina di dettaglio è aperta in modalità sola lettura', true);
  }
};

export const verifyGeneralDataAndHierarchy = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.detailAreaTab).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.detailAreaNameInput).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });
  await expect.poll(() => censusSheetPage.getDetailPodsCount(), { timeout: 10000 }).toBeGreaterThan(0);
  await expect.poll(() => censusSheetPage.getDetailHomogeneousAreasCount(), { timeout: 10000 }).toBeGreaterThan(0);

  if (reporter) {
    reporter.addStep('I dati generali, l\'area e le gerarchie POD e Aree Omogenee sono visualizzati', true);
  }
};

export const navigateHierarchy = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  await censusSheetPage.clickFirstPod();

  await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
  await expect.poll(() => censusSheetPage.getDetailPodsCount(), { timeout: 10000 }).toBeGreaterThan(0);

  if (reporter) {
    reporter.addStep('La gerarchia dei POD risponde alla navigazione e i nodi restano visualizzati', true);
  }
};
