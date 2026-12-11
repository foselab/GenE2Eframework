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

export const performSearchWithLongName = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Inserisci un nome molto lungo nella barra di ricerca');
  }
  const censusSheetPage = new CensusSheetPage(page);
  // Create a very long name
  const longName = 'A'.repeat(200);
  await censusSheetPage.searchByName(longName);
  
  if (reporter) {
    reporter.addStep('Esegui la ricerca');
  }
  await page.getByPlaceholder('Cerca').press('Enter');
  await page.waitForLoadState('networkidle');
};