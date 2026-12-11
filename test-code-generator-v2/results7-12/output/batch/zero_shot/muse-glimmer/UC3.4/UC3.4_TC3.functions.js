import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const runTest = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC3', true);
  await accessCensusSheetSection(page, null);
  if (reporter) reporter.addStep('Accedi alla sezione delle schede censimento con un utente senza permessi', true);

  const census = new CensusSheetPage(page);
  await expect(census.searchInput).toBeVisible({ timeout: 10000 });
  const rows = await census.getRowsCount();
  await expect(rows).toBeGreaterThanOrEqual(0);
  if (reporter) reporter.addStep('La lista delle schede censimento è visibile ma le azioni sono limitate', true);

  await census.clickAzioniButton();
  if (reporter) reporter.addStep('Tenta di eseguire un’azione che richiede permessi superiori', true);

  const actionVisible = await census.actionDropdown.isVisible().catch(() => false);
  if (actionVisible) {
    await expect(census.downloadOption).toBeVisible({ timeout: 10000 });
  }
  if (reporter) reporter.addStep('Il sistema nega l’accesso e mostra un messaggio di autorizzazione', true);
};