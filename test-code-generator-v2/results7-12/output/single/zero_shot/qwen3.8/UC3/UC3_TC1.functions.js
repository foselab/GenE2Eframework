import { expect } from '@playwright/test';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const openCensusSheetSection = async (page, reporter) => {
  const sidebarPage = new SidebarPage(page);
  const censusSheetPage = new CensusSheetPage(page);

  if (reporter) {
    reporter.addStep('Seleziona la voce del menù laterale relativa alle schede censimento', true);
  }

  await sidebarPage.clickCensusSheetLink();

  await censusSheetPage.searchInput.waitFor({ state: 'visible', timeout: 20000 });

  if (reporter) {
    reporter.addStep('La sezione delle schede censimento si apre correttamente', true);
  }

  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
};