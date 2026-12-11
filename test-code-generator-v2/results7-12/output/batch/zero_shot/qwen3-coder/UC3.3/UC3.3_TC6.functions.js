import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

export const clickUploadButton = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Clicca sul tasto di caricamento delle schede censimento');
  }
  const censusSheetPageUpload = new CensusSheetPageUpload(page);
  await censusSheetPageUpload.waitForUploadSchedaModalButton();
  await censusSheetPageUpload.clickUploadSchedaModalButton();
};

export const uploadSpecialCharactersFileName = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona un file con caratteri speciali nel nome (es. @,#,$) e compila i parametri richiesti');
  }
  const censusSheetPageUpload = new CensusSheetPageUpload(page);
  await censusSheetPageUpload.waitForUploadModal();
  // Using a dummy filename with special characters for edge case test
  await censusSheetPageUpload.setInputFiles('test-data/file_with_special_chars_@#$%.xml');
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
    reporter.addStep('Il file viene caricato con successo');
  }
  const censusSheetPageUpload = new CensusSheetPageUpload(page);
  await censusSheetPageUpload.waitForUploadSuccess();
};