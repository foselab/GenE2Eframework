import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const testCensusSheetUsability = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla sezione delle schede censimento');
  }
  const sidebarPage = new SidebarPage(page);
  await sidebarPage.clickCensusSheetLink();
  
  if (reporter) {
    reporter.addStep('Esegui le principali azioni previste nella sezione (es. filtrare, ordinare)');
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.open();
  
  // Test sorting functionality
  await censusSheetPage.clickSchedaColumn();
  await page.waitForLoadState('networkidle');
  
  await censusSheetPage.clickProprietarioColumn();
  await page.waitForLoadState('networkidle');
  
  await censusSheetPage.clickComuneColumn();
  await page.waitForLoadState('networkidle');
  
  // Test search functionality
  await censusSheetPage.searchByName('Abriola');
  await page.waitForLoadState('networkidle');
};