import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const openCensusSheetSection = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Seleziona la voce del menù laterale relativa alle schede censimento');
  }
  
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.open();
  
  if (reporter) {
    reporter.addStep('La sezione delle schede censimento si apre correttamente');
  }
};

export const clickActionsButtonOnCensusSheet = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Clicca sul tasto azioni di una scheda censimento');
  }
  
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioniButton();
  
  if (reporter) {
    reporter.addStep('Viene visualizzata la palette di operazioni disponibili');
  }
};