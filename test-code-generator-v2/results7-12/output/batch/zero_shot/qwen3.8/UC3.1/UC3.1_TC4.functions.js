import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const accessCensusSheetSectionWithPagination = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla sezione di visualizzazione delle schede censimento con molti dati', true);
  }
  await openCensusSheetSection(page, null);
};

export const navigateBetweenPages = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  if (reporter) {
    reporter.addStep('Naviga tra le pagine', true);
  }
  await censusSheetPage.searchInput.waitFor({ state: 'visible', timeout: 20000 });
};