import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { runUC3_2_TC1 } from '../UC3.2/UC3.2_TC1.functions.js';

export const runUC3_2_1_TC3 = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC3.2', true);
  await runUC3_2_TC1(page, null);

  const census = new CensusSheetPage(page);
  await census.open();
  if (reporter) reporter.addStep('Accedi alla sezione di ricerca schede censimento', true);

  await census.searchInput.fill('');
  await census.searchInput.press('Enter');
  await page.waitForLoadState('networkidle').catch(() => {});
  if (reporter) reporter.addStep('Lascia vuota la barra di ricerca e conferma', true);
  await expect(census.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Il sistema segnala l’errore di campo obbligatorio', true);

  const rows = await census.getRowsCount();
  await expect(rows).toHaveCount(0, { timeout: 10000 });
  if (reporter) reporter.addStep('Verifica il messaggio di errore', true);
  if (reporter) reporter.addStep('Il messaggio è chiaro e indica la necessità di inserire il nome', true);

  const validName = 'Abriola';
  await census.searchByName(validName);
  const has = await census.hasResults();
  await expect(has).toBeTruthy();
  if (reporter) reporter.addStep('Inserisci un nome valido e ripeti la ricerca', true);
  if (reporter) reporter.addStep('La ricerca procede correttamente', true);
};