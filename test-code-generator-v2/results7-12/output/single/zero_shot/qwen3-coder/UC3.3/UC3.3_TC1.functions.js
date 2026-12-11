import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

export const uploadValidCensusSheet = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Clicca sul tasto di caricamento delle schede censimento');
  }
  
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.waitForUploadSchedaModalButton();
  await censusSheetPage.clickUploadSchedaModalButton();
  
  if (reporter) {
    reporter.addStep('La finestra di caricamento si apre correttamente');
  }
  
  if (reporter) {
    reporter.addStep('Seleziona il file XML valido con il metodo uploadValidSheet, che carica test-data/SchedaCensimentoV2_Esempio1.xml');
  }
  
  const censusSheetPageUpload = new CensusSheetPageUpload(page);
  await censusSheetPageUpload.waitForUploadModal();
  await censusSheetPageUpload.uploadValidSheet();
  
  if (reporter) {
    reporter.addStep('Il sistema accetta il file e i parametri');
  }
  
  if (reporter) {
    reporter.addStep('Procedi all’upload del file');
  }
  
  await censusSheetPageUpload.waitForUploadApplyButton();
  await censusSheetPageUpload.clickUploadApplyButton();
  
  if (reporter) {
    reporter.addStep('La barra di caricamento appare e il file viene caricato con successo');
  }
  
  await censusSheetPageUpload.waitForUploadSuccess();
};