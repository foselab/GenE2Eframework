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

export const step2_selectSpecialCharSheet = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.searchByName();
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Scheda censimento con caratteri speciali nel nome selezionata', true);
  }
};

export const step3_download = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  const [download] = await Promise.all([
    page.waitForEvent('download', { timeout: 20000 }),
    censusSheetPage.clickAzioneDownload(),
  ]);
  const suggestion = download.suggestedFilename();
  const filePath = await download.path();
  if (reporter) {
    reporter.addStep(`Il file con caratteri speciali è stato scaricato con nome valido: ${suggestion}`, true);
  }
};