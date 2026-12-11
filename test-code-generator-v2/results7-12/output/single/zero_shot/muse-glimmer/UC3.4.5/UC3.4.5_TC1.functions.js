import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { preconditionUC3 } from '../UC3.4/UC3.4_TC1.functions.js';

export const preconditionUC3_5 = async (page, reporter) => {
  await preconditionUC3(page, reporter);
  if (reporter) {
    reporter.addStep('Precondizione UC3.4 eseguita', true);
  }
};

export const selectDetailOperation = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickAzioneDettaglio();
  await censusPage.waitForDetailPage();
  await expect(page).toHaveURL(/censustechsheet\//, { timeout: 10000 });
  await expect(censusPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Operazione di dettaglio selezionata e pagina di dettaglio aperta correttamente', true);
  }
};

export const verifyDetailDataPresence = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  await expect(censusPage.detailPodTree).toBeVisible({ timeout: 10000 });
  await expect(censusPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });
  const podsCount = await censusPage.getDetailPodsCount();
  const hasCount = await censusPage.getDetailHomogeneousAreasCount();
  if (reporter) {
    reporter.addStep(`Dati generali, POD (${podsCount}) e Aree Omogenee (${hasCount}) visualizzati correttamente`, true);
  }
};

export const navigateHierarchy = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  const podsBefore = await censusPage.getDetailPodsCount();
  await censusPage.clickFirstPod();
  await censusPage.detailPodTree.waitFor({ state: 'visible', timeout: 10000 });
  const podsAfter = await censusPage.getDetailPodsCount();
  if (reporter) {
    reporter.addStep(`Navigazione nella gerarchia POD eseguita senza errori (nodi prima: ${podsBefore}, dopo: ${podsAfter})`, true);
  }
};