import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { precondition as parentPrecondition } from '../UC3.4/UC3.4_TC1.functions.js';

export const precondition = async (page, reporter) => {
  const startTime = new Date().getTime();
  await parentPrecondition(page, null);
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.5_TC1_ID0', 'Precondition UC3.4', 'Sezione schede censimento aperta', 'Precondition completata', true, '', executionTime);
  }
};

export const selectDetailOperation = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickAzioneDettaglio();
  await censusPage.waitForDetailPage();
  await expect(censusPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.5_TC1_ID1', 'Seleziona operazione di dettaglio', 'Pagina di dettaglio aperta correttamente', 'Dettaglio visibile', true, '', executionTime);
  }
};

export const verifyDataPresence = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  await expect(censusPage.detailPodTree).toBeVisible({ timeout: 10000 });
  await expect(censusPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });
  const podsCount = await censusPage.getDetailPodsCount();
  const areasCount = await censusPage.getDetailHomogeneousAreasCount();
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.5_TC1_ID2', 'Verifica presenza dati generali e gerarchie', 'Tutti i dati richiesti sono visualizzati', `Pods: ${podsCount}, Aree: ${areasCount}`, true, '', executionTime);
  }
};

export const navigateHierarchy = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickFirstPod();
  await expect(censusPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4.5_TC1_ID3', 'Naviga nella gerarchia POD e Aree Omogenee', 'Navigazione senza errori', 'Navigazione completata', true, '', executionTime);
  }
};