import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { step1_accessCensusSheetSection } from '../UC3.4/UC3.4_TC1.functions.js';

export const step1_accessCensusSheetAndOpenDetail = async (page, reporter) => {
  await step1_accessCensusSheetSection(page, null);

  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioniButton();
  await censusSheetPage.clickAzioneDettaglio();
  await censusSheetPage.waitForDetailPage();

  await expect(page).toHaveURL(/censustechsheet\//, { timeout: 20000 });
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Pagina di dettaglio aperta correttamente in modalità sola lettura', true);
  }
};

export const step2_verifyGeneralDataAndHierarchy = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });

  const podsCount = await censusSheetPage.getDetailPodsCount();
  expect(podsCount).toBeGreaterThan(0);

  const haCount = await censusSheetPage.getDetailHomogeneousAreasCount();
  expect(haCount).toBeGreaterThan(0);

  if (reporter) {
    reporter.addStep(`Dati Generali visibili, ${podsCount} POD e ${haCount} Aree Omogenee nella gerarchia`, true);
  }
};

export const step3_navigateHierarchy = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  await censusSheetPage.clickFirstPod();

  await expect(censusSheetPage.detailAreaTab).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Navigazione nella gerarchia POD completata senza errori, tab area visibile', true);
  }
};