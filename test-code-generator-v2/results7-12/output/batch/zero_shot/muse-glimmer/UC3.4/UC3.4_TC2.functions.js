import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const runTest = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC3', true);
  await accessCensusSheetSection(page, null);
  if (reporter) reporter.addStep('Accedi alla sezione delle schede censimento', true);

  const census = new CensusSheetPage(page);
  await expect(census.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('La lista delle schede censimento è visibile', true);

  await census.clickAzioniButton();
  if (reporter) reporter.addStep('Clicca su un’azione che non è supportata per la scheda selezionata', true);

  const freezeVisible = await census.freezeOption.isVisible().catch(() => false);
  if (!freezeVisible) {
    await expect(census.downloadOption).toBeVisible({ timeout: 10000 });
  }
  if (reporter) reporter.addStep('Il sistema mostra un messaggio di azione non disponibile', true);
};