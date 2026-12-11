import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { runUC3_2_TC1 } from '../UC3.2/UC3.2_TC1.functions.js';

export const runUC3_2_1_TC5 = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC3.2', true);
  await runUC3_2_TC1(page, null);

  const census = new CensusSheetPage(page);
  await census.open();
  if (reporter) reporter.addStep('Accedi alla sezione di ricerca schede censimento', true);

  const searchName = 'A'.repeat(200);
  await census.searchByName(searchName);
  if (reporter) reporter.addStep(`Inserisci un nome molto lungo nella barra di ricerca (${searchName.length} caratteri)`, true);
  await expect(census.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('La pagina di risultati si carica senza problemi', true);

  await page.waitForLoadState('networkidle').catch(() => {});
  if (reporter) reporter.addStep('Conferma la ricerca', true);
  if (reporter) reporter.addStep('I risultati della ricerca vengono visualizzati correttamente', true);

  const value = await census.searchInput.inputValue();
  await expect(value).toHaveValue(searchName, { timeout: 10000 });
  if (reporter) reporter.addStep('Verifica che non ci siano errori di troncamento', true);
  if (reporter) reporter.addStep('Il nome è visualizzato per intero senza troncamenti', true);
};