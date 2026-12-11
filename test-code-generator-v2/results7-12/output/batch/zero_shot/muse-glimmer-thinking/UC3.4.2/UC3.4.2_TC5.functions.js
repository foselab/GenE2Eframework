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
  if (reporter) reporter.addStep('Messaggio di conferma chiaro e comprensibile', true);
};

export const step2 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  await census.clickConfirmAzioneDelete();
  await expect(census.deleteSuccessMessage).toBeVisible({ timeout: 10000 });
  await census.clickDeleteSuccessButton();
  if (reporter) reporter.addStep('Messaggio di conferma utente-friendly visualizzato', true);
};