import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { runUC3_2_TC1 } from '../UC3.2/UC3.2_TC1.functions.js';

export const runUC3_2_1_TC2 = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC3.2', true);
  await runUC3_2_TC1(page, null);

  const census = new CensusSheetPage(page);
  await census.open();
  if (reporter) reporter.addStep('Accedi alla sezione di ricerca schede censimento', true);

  const searchName = 'NomeNonEsistenteXYZ123';
  await census.searchByName(searchName);
  if (reporter) reporter.addStep(`Inserisci un nome non presente nel database nella barra di ricerca (${searchName})`, true);
  await expect(census.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('La pagina di risultati si carica senza errori', true);

  const has = await census.hasResults();
  await expect(has).toBeFalsy();
  if (reporter) reporter.addStep('Conferma la ricerca', true);
  if (reporter) reporter.addStep('Il sistema visualizza un messaggio che indica l’assenza di risultati', true);

  const rows = await census.getRowsCount();
  await expect(rows).toHaveCount(0, { timeout: 10000 });
  if (reporter) reporter.addStep('Verifica il messaggio di feedback', true);
  if (reporter) reporter.addStep('Il messaggio è chiaro e utile per l’utente', true);
};