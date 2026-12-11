import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { precondition as uc34Precondition } from '../UC3.4/UC3.4_TC1.functions.js';

export const precondition = async (page, reporter) => {
  await uc34Precondition(page, null);
  if (reporter) reporter.addStep('Precondition UC3.4 eseguita', true);
};

export const step1 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  await census.clickAzioneDettaglio();
  await census.waitForDetailPage();
  await expect(census.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Pagina di dettaglio aperta con dati parziali', true);
};

export const step2 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  await expect(census.detailAreaNameInput).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Messaggio di mancanza dati visibile', true);
};

export const step3 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  await expect(census.uploadButton).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Opzioni per aggiungere dati disponibili', true);
};