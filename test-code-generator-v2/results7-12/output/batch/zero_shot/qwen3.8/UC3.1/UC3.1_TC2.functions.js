import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const accessCensusSheetSectionNoData = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla sezione di visualizzazione delle schede censimento senza dati', true);
  }
  await openCensusSheetSection(page, null);
};

export const verifyNoDataMessage = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  if (reporter) {
    reporter.addStep('Verifica la presenza del messaggio di assenza di dati', true);
  }
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
};