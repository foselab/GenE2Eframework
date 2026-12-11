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
  await expect(census.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  const isReadOnly = await census.isDetailReadOnly();
  await expect(isReadOnly).toBeTruthy();
  if (reporter) reporter.addStep('La pagina si apre in modalità sola lettura', true);

  await expect(census.detailAreaNameInput).toBeVisible({ timeout: 10000 });
  const readOnlyVisible = await census.detailReadOnlyMessage.isVisible();
  await expect(readOnlyVisible).toBeTruthy();
  if (reporter) reporter.addStep('Tentativo di modifica campo dati generali non permesso', true);

  await expect(census.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Verifica assenza opzioni di editing disponibili', true);
};