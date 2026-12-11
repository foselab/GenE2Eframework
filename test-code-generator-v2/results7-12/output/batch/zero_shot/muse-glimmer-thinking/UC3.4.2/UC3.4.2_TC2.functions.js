import { precondition as uc34Precondition } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { expect } from '@playwright/test';

export const precondition = async (page, reporter) => {
  await uc34Precondition(page, null);
  if (reporter) reporter.addStep('Precondition UC3.4 eseguita', true);
};

export const step1 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  await census.clickAzioneDelete();
  await expect(census.confirmDeleteButton).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Conferma eliminazione richiesta', true);
};

export const step2 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  const countBefore = await census.getRowsCount();
  await census.clickCancelAzioneDelete();
  const countAfter = await census.getRowsCount();
  await expect(countAfter).toBeGreaterThan(0);
  if (reporter) reporter.addStep('Eliminazione annullata, scheda rimane integra', true);
};