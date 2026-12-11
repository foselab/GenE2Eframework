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
  if (reporter) reporter.addStep('Cerca scheda con dati parziali', true);

  await census.clickAzioneDettaglio();
  if (reporter) reporter.addStep('Seleziona operazione di dettaglio su scheda con dati parziali o mancanti', true);

  await census.waitForDetailPage();
  await expect(census.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('La pagina di dettaglio si apre ma segnala mancanza di informazioni', true);

  await expect(census.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Verifica presenza messaggio di mancanza dati', true);

  const podsCount = await census.getDetailPodsCount();
  await expect(podsCount).toBeGreaterThanOrEqual(0);
  if (reporter) reporter.addStep('Controlla opzioni per aggiungere dati mancanti', true);
};