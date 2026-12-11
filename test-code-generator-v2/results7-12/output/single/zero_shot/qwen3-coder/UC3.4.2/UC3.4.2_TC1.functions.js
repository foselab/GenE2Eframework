import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const deleteCensusSheet = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Seleziona l\'operazione di cancellazione di una scheda censimento esistente');
  }
  
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioniButton();
  await censusSheetPage.clickAzioneDelete();
  
  if (reporter) {
    reporter.addStep('Viene richiesta la conferma dell\'eliminazione');
  }
};

export const confirmCensusSheetDeletion = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Conferma l\'eliminazione della scheda indicata');
  }
  
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickConfirmAzioneDelete();
  
  if (reporter) {
    reporter.addStep('Il sistema elimina la scheda e visualizza un messaggio di conferma');
  }
};