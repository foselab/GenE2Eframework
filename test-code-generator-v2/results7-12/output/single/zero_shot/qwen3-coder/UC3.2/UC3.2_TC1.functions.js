import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const searchCensusSheet = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Accedi alla sezione di ricerca schede censimento');
  }
  
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.open();
  
  if (reporter) {
    reporter.addStep('La barra di ricerca è visibile');
  }
  
  await censusSheetPage.searchInput.waitFor({ state: 'visible', timeout: 10000 });
  
  if (reporter) {
    reporter.addStep('Inserisci parametri di ricerca validi (es. nome, data)');
  }
  
  await censusSheetPage.searchInput.fill('Abriola');
  
  if (reporter) {
    reporter.addStep('Esegui la ricerca');
  }
  
  await censusSheetPage.searchInput.press('Enter');
  await page.waitForLoadState('networkidle');
  
  if (reporter) {
    reporter.addStep('Vengono visualizzate le informazioni relative ai parametri inseriti');
  }
};