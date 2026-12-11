import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { authenticateUser, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const ensurePreconditionUC3 = async (page, reporter) => {
  await authenticateUser(page, null);
  await openCensusSheetSection(page, null);
  if (reporter) {
    reporter.addStep('Precondition UC3 eseguita', true);
  }
};

export const accessSearchSection = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('La barra di ricerca è visibile', true);
  }
};

export const insertSearchParameters = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await censusPage.searchByName('Abriola');
  if (reporter) {
    reporter.addStep('Parametri di ricerca validi inseriti', true);
  }
};

export const executeSearch = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await expect(async () => {
    const count = await censusPage.getRowsCount();
    return count;
  }).toBeGreaterThan(0, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Informazioni relative ai parametri inseriti visualizzate', true);
  }
};