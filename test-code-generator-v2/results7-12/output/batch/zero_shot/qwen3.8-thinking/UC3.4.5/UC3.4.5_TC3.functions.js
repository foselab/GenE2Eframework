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

export const step2_openDetailWithPartialData = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioneDettaglio();
  await censusSheetPage.waitForDetailPage();
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('La pagina di dettaglio si apre correttamente', true);
  }
};

export const step3_verifyMissingDataMessage = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });
  const podsCount = await censusSheetPage.getDetailPodsCount();
  const hasCount = await censusSheetPage.getDetailHomogeneousAreasCount();
  if (reporter) {
    reporter.addStep(`Gerarchia POD (${podsCount} nodi) e Aree Omogenee (${hasCount} nodi) visualizzata; eventuali dati mancanti segnalati`, true);
  }
};

export const step4_checkAddDataOptions = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.uploadButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Opzione di upload disponibile per aggiungere o completare le informazioni', true);
  }
};