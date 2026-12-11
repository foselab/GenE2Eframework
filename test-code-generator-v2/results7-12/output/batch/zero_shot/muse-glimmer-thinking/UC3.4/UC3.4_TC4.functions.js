import { precondition as uc3Precondition, step2 as uc3Step2 } from '../UC3/UC3_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { expect } from '@playwright/test';

export const precondition = async (page, reporter) => {
  await uc3Precondition(page, null);
  if (reporter) reporter.addStep('Precondition UC3 eseguita', true);
};

export const step1 = async (page, reporter) => {
  await uc3Step2(page, null);
  const census = new CensusSheetPage(page);
  await expect(census.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Lista schede censimento visibile', true);
};

export const step2 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  await census.clickAzioniButton();
  await expect(census.downloadOption).toBeVisible({ timeout: 10000 });
  await expect(census.editOption).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Selezione multipla azioni eseguita correttamente', true);
};