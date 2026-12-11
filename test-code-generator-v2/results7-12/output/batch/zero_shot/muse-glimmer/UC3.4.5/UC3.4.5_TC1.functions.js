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
  if (reporter) reporter.addStep('Cerca scheda esistente', true);

  await census.clickAzioneDettaglio();
  if (reporter) reporter.addStep('Seleziona l’operazione di dettaglio su una scheda esistente', true);

  await census.waitForDetailPage();
  await expect(census.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('La pagina di dettaglio si apre correttamente', true);

  await expect(census.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  const podsCount = await census.getDetailPodsCount();
  const hasCount = podsCount > 0;
  await expect(hasCount).toBeTruthy();
  const areasCount = await census.getDetailHomogeneousAreasCount();
  const hasAreas = areasCount > 0;
  await expect(hasAreas).toBeTruthy();
  if (reporter) reporter.addStep('Verifica presenza dati generali e gerarchie POD e Aree Omogenee', true);

  await census.clickFirstPod();
  await expect(census.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Navigazione nella gerarchia POD e Aree Omogenee senza errori', true);
};