import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

export const clickUploadButton = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Clicca sul tasto di caricamento delle schede censimento');
  }
  const censusSheetPageUpload = new CensusSheetPageUpload(page);
  await censusSheetPageUpload.waitForUploadSchedaModalButton();
  await censusSheetPageUpload.clickUploadSchedaModalButton();
};

export const uploadValidSheet = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona il file XML valido con il metodo uploadValidSheet, che carica test-data/SchedaCensimentoV2_Esempio1.xml');
  }
  const censusSheetPageUpload = new CensusSheetPageUpload(page);
  await censusSheetPageUpload.waitForUploadModal();
  await censusSheetPageUpload.uploadValidSheet();
};

export const clickUploadApplyButton = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Procedi all’upload del file');
  }
  const censusSheetPageUpload = new CensusSheetPageUpload(page);
  await censusSheetPageUpload.waitForUploadApplyButton();
  await censusSheetPageUpload.clickUploadApplyButton();
};

export const waitForUploadSuccess = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('La barra di caricamento appare e il file viene caricato con successo');
  }
  const censusSheetPageUpload = new CensusSheetPageUpload(page);
  await censusSheetPageUpload.waitForUploadSuccess();
};