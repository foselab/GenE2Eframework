import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const accessCensusSheetSection = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla sezione di visualizzazione delle schede censimento', true);
  }
  await openCensusSheetSection(page, null);
};

export const sortTableByColumn = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  if (reporter) {
    reporter.addStep('Seleziona una colonna per l’ordinamento e clicca sul nome della colonna', true);
  }
  await censusSheetPage.clickSchedaColumn();
  await censusSheetPage.searchInput.waitFor({ state: 'visible', timeout: 20000 });
};

export const scrollTableHorizontally = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  if (reporter) {
    reporter.addStep('Scorri lateralmente per visualizzare tutte le colonne', true);
  }
  await censusSheetPage.clickSottomissioneColumn();
  await censusSheetPage.searchInput.waitFor({ state: 'visible', timeout: 20000 });
};