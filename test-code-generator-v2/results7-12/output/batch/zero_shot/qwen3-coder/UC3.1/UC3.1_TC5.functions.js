import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const navigateToCensusSheetSection = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla sezione di visualizzazione delle schede censimento');
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.open();
  
  if (reporter) {
    reporter.addStep('La tabella con le informazioni viene visualizzata correttamente');
  }
  await censusSheetPage.searchByName();
};

export const performSearch = async (page, searchTerm, reporter) => {
  if (reporter) {
    reporter.addStep(`Inserisci un termine di ricerca e premi il pulsante di ricerca: ${searchTerm}`);
  }
  const censusSheetPage = new CensusSheetPage(page);
  
  await censusSheetPage.searchByName(searchTerm);
  
  if (reporter) {
    reporter.addStep('I risultati della ricerca vengono visualizzati correttamente');
  }
};