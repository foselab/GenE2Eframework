import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const testCensusSheetUsability = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla sezione delle schede censimento', true);
  }
  await performValidLogin(page, null);

  const sidebarPage = new SidebarPage(page);
  const censusSheetPage = new CensusSheetPage(page);

  await sidebarPage.clickCensusSheetLink();
  await censusSheetPage.searchInput.waitFor({ state: 'visible', timeout: 20000 });

  if (reporter) {
    reporter.addStep('Esegui le principali azioni previste nella sezione (es. filtrare, ordinare)', true);
  }
  await censusSheetPage.searchByName('Abriola');
  await censusSheetPage.clickSchedaColumn();
  await censusSheetPage.clickProprietarioColumn();
  await censusSheetPage.clickComuneColumn();
};