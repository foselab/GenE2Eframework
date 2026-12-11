import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const navigateToCensusSheetSection = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla piattaforma e autenticati correttamente');
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.open();
  
  if (reporter) {
    reporter.addStep('Seleziona la voce del menù laterale relativa alle schede censimento');
  }
  await page.waitForURL(/censustechsheet/, { timeout: 20000 });
};

export const performSearchWithEmptyName = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Lascia vuota la barra di ricerca e conferma');
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.searchByName('');
  
  if (reporter) {
    reporter.addStep('Esegui la ricerca');
  }
  await page.getByPlaceholder('Cerca').press('Enter');
  await page.waitForLoadState('networkidle');
};