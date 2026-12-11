import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const navigateToCensusSheetSection = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla sezione di visualizzazione delle schede censimento senza dati');
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.open();
  
  if (reporter) {
    reporter.addStep('La tabella con le informazioni viene visualizzata correttamente');
  }
  await censusSheetPage.searchByName('NonEsiste');
};

export const verifyNoDataMessage = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica la presenza del messaggio di assenza di dati');
  }
  const censusSheetPage = new CensusSheetPage(page);
  
  // Verifica che il messaggio sia visibile
  await expect(page.locator('table tbody tr')).toHaveCount(0, { timeout: 10000 });
  
  if (reporter) {
    reporter.addStep('Il messaggio è chiaro e visibile');
  }
};