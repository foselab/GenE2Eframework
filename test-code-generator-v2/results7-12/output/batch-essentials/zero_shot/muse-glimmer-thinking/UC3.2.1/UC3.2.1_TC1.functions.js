import { precondition as uc32Precondition } from '../UC3.2/UC3.2_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { expect } from '@playwright/test';

export const precondition = async (page, reporter) => {
  await uc32Precondition(page, null);
  if (reporter) reporter.addStep('Precondition UC3.2', true);
};

export const step1 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  await census.searchByName('Abriola');
  if (reporter) reporter.addStep('Nome valido inserito nella barra di ricerca', true);
};

export const step2 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  const rows = await census.getRowsCount();
  await expect(rows).toBeGreaterThan(0, { timeout: 10000 });
  if (reporter) reporter.addStep(`Risultati visualizzati, righe trovate: ${rows}`, true);
};

export const step3 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  await census.clickAzioneDettaglio();
  await census.waitForDetailPage();
  await expect(census.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Dettagli scheda censimento visualizzati correttamente', true);
};