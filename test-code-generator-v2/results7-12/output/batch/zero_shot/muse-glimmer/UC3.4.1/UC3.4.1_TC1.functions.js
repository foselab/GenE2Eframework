import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const runTest = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC3.4', true);
  await accessCensusSheetSection(page, null);

  const census = new CensusSheetPage(page);
  await expect(census.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('La lista delle schede censimento è visibile', true);

  await census.clickAzioniButton();
  if (reporter) reporter.addStep('Clicca sul tasto azioni di una scheda censimento', true);

  await expect(census.downloadOption).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Viene visualizzata la palette di operazioni disponibili', true);

  if (reporter) reporter.addStep('Seleziona l’operazione di download della scheda censimento', true);
  const [download] = await Promise.all([
    page.waitForEvent('download', { timeout: 20000 }),
    census.clickAzioneDownload()
  ]);
  await expect(download).toBeTruthy();
  if (reporter) reporter.addStep('Il browser avvia il download', true);

  const fileName = download.suggestedFilename();
  await expect(fileName).toBeTruthy();
  if (reporter) reporter.addStep('Il file viene scaricato correttamente', true);
};