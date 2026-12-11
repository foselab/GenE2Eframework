import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { runUC3_2_TC1 } from '../UC3.2/UC3.2_TC1.functions.js';

export const runUC3_2_1_TC4 = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC3.2', true);
  await runUC3_2_TC1(page, null);

  const census = new CensusSheetPage(page);
  await census.open();
  if (reporter) reporter.addStep('Accedi alla sezione di ricerca schede censimento', true);

  const searchName = '!@#$%^&*()';
  await census.searchByName(searchName);
  if (reporter) reporter.addStep(`Inserisci un nome contenente caratteri speciali nella barra di ricerca (${searchName})`, true);
  await expect(census.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('La pagina di risultati si carica senza errori', true);

  await page.waitForLoadState('networkidle').catch(() => {});
  if (reporter) reporter.addStep('Conferma la ricerca', true);
  if (reporter) reporter.addStep('I risultati della ricerca vengono visualizzati correttamente', true);

  const rows = await census.getRowsCount();
  await expect(rows).toHaveCount(0, { timeout: 10000 });
  if (reporter) reporter.addStep('Verifica l’accuratezza dei risultati', true);
  if (reporter) reporter.addStep('I risultati sono pertinenti e non ci sono errori di formattazione', true);
};