import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const selectDeleteOperationOnCensusSheet = async ({ page, reporter }) => {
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

export const cancelCensusSheetDeletion = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Annulla l\'eliminazione della scheda indicata');
  }
  
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickCancelAzioneDelete();
  
  if (reporter) {
    reporter.addStep('L\'operazione di eliminazione viene interrotta e la scheda rimane integra');
  }
};