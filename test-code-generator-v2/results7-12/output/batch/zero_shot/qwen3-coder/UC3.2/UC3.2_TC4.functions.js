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

export const performSearchWithManyParameters = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Inserisci molti parametri di ricerca validi (es. nome, data, indirizzo)');
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.searchInput.fill('Abriola 2023 Via Roma');
  
  if (reporter) {
    reporter.addStep('Esegui la ricerca');
  }
  await censusSheetPage.searchInput.press('Enter');
  await page.waitForLoadState('networkidle');
};