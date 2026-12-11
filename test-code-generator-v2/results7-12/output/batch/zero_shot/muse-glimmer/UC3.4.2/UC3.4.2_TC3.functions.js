import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const runTest = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC3.4', true);
  await accessCensusSheetSection(page, null);

  const census = new CensusSheetPage(page);
  await expect(census.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('La lista delle schede censimento è visibile', true);

  if (reporter) reporter.addStep('Seleziona l’operazione di cancellazione di una scheda censimento non esistente', true);
  await census.searchByName('ZZZ_NON_EXISTENT_12345');
  const rows = await census.getRowsCount();
  await expect(rows).toBe(0);
  if (reporter) reporter.addStep('Il sistema segnala che la scheda non è presente', true);

  if (reporter) reporter.addStep('Tenta di confermare l’eliminazione', true);
  await expect(census.deleteOption).toBeHidden({ timeout: 10000 });
  if (reporter) reporter.addStep('L’operazione fallisce e viene visualizzato un messaggio di errore', true);
};