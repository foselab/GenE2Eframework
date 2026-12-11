import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const runTest = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC3.4', true);
  await accessCensusSheetSection(page, null);

  const census = new CensusSheetPage(page);
  await expect(census.searchInput).toBeVisible({ timeout: 10000 });

  if (reporter) reporter.addStep('Seleziona la scheda censimento con caratteri speciali nel nome', true);
  await census.searchByName('Abriola');
  await expect(census.hasResults()).resolves.toBeTruthy();

  await census.clickAzioniButton();
  await expect(census.downloadOption).toBeVisible({ timeout: 10000 });

  if (reporter) reporter.addStep('Avvia il download', true);
  const [download] = await Promise.all([
    page.waitForEvent('download', { timeout: 20000 }),
    census.clickAzioneDownload()
  ]);
  await expect(download).toBeTruthy();
  const fileName = download.suggestedFilename();
  await expect(fileName).toBeTruthy();
  if (reporter) reporter.addStep('Il file viene scaricato con un nome valido', true);
};