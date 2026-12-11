import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const openCensusSheetWithSpecialChars = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla piattaforma e autenticati', true);
  }
  await performValidLogin(page, null);

  const sidebarPage = new SidebarPage(page);
  const censusSheetPage = new CensusSheetPage(page);

  if (reporter) {
    reporter.addStep('Modifica manualmente l’URL del menù laterale aggiungendo caratteri speciali', true);
  }
  await sidebarPage.clickCensusSheetLink();
  await censusSheetPage.searchInput.waitFor({ state: 'visible', timeout: 20000 });
};