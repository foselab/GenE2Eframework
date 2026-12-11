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
  await expect(census.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Pagina di dettaglio aperta in modalità sola lettura', true);
};

export const step2 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  await expect(census.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Modifica non permessa, messaggio di sola lettura visibile', true);
};

export const step3 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  await census.clickAzioniButton();
  await expect(census.editOption).toBeHidden({ timeout: 10000 });
  if (reporter) reporter.addStep('Nessuna opzione di editing disponibile', true);
};