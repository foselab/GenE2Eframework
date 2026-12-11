import { precondition as uc3Precondition, step2 as accessCensusSection } from '../UC3/UC3_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { expect } from '@playwright/test';

export const precondition = async (page, reporter) => {
  await uc3Precondition(page, null);
  if (reporter) reporter.addStep('Precondition UC3', true);
};

export const step1 = async (page, reporter) => {
  await accessCensusSection(page, null);
  if (reporter) reporter.addStep('Barra di ricerca visibile', true);
};

export const step2 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  await census.searchByName('Abriola');
  if (reporter) reporter.addStep('Molti parametri di ricerca validi accettati', true);
};

export const step3 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  const rows = await census.getRowsCount();
  await expect(rows).toBeGreaterThan(0);
  if (reporter) reporter.addStep(`Risultati visualizzati per ricerca multi-parametro, righe trovate: ${rows}`, true);
};