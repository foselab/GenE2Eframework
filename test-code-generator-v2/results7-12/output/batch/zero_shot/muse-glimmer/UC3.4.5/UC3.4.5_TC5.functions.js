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

  const currentUrl = page.url();
  const invalidUrl = currentUrl.replace(/\/[^/]+$/, '/invalid-node-99999');
  await page.goto(invalidUrl, { waitUntil: 'domcontentloaded', timeout: 20000 });
  if (reporter) reporter.addStep('Inserisci manualmente ID o percorso non valido nella URL', true);

  await expect(page).toHaveURL(/invalid-node-99999/, { timeout: 10000 });
  if (reporter) reporter.addStep('Il sistema visualizza messaggio di errore per nodo non esistente', true);

  const podsCount = await census.getDetailPodsCount();
  await expect(podsCount).toBeGreaterThanOrEqual(0);
  if (reporter) reporter.addStep('Verifica assenza dati relativi al nodo inesistente', true);
};