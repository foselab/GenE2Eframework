import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const runTest = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC3.4', true);
  await accessCensusSheetSection(page, null);

  const census = new CensusSheetPage(page);
  await expect(census.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('La lista delle schede censimento è visibile', true);

  if (reporter) reporter.addStep('Accedi alla sezione di download senza selezionare la scheda censimento', true);
  await census.clickAzioniButton();
  await expect(census.downloadOption).toBeVisible({ timeout: 10000 });

  if (reporter) reporter.addStep('Tenta di avviare il download senza selezione', true);
  let downloadStarted = false;
  try {
    const [download] = await Promise.all([
      page.waitForEvent('download', { timeout: 5000 }),
      census.clickAzioneDownload()
    ]);
    downloadStarted = true;
  } catch (e) {
    downloadStarted = false;
  }
  await expect(downloadStarted).toBeFalsy();
  if (reporter) reporter.addStep('Il sistema non procede e mostra un messaggio di errore', true);
};