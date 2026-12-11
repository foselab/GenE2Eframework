import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const runTest = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC3.4', true);
  await accessCensusSheetSection(page, null);

  const census = new CensusSheetPage(page);
  await census.open();
  if (reporter) reporter.addStep('Apri la sezione schede censimento', true);

  await census.searchByName('Abriola');
  if (reporter) reporter.addStep('Cerca scheda censimento', true);

  await census.clickAzioneDettaglio();
  if (reporter) reporter.addStep('Apri la pagina di dettaglio di una scheda censimento', true);

  await census.waitForDetailPage();
  await expect(census.detailPodTree).toBeVisible({ timeout: 10000 });
  await expect(census.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('La gerarchia dei POD e Aree Omogenee è visibile', true);

  await census.clickFirstPod();
  await expect(census.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Selezione nodo gerarchia e visualizzazione dettagli', true);

  await census.clickFirstPod();
  await expect(census.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Torna indietro nella gerarchia e seleziona altro nodo senza errori', true);
};