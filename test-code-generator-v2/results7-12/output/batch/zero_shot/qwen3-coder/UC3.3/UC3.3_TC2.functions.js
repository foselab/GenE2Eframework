import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

export const clickUploadButton = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Clicca sul tasto di caricamento delle schede censimento');
  }
  const censusSheetPageUpload = new CensusSheetPageUpload(page);
  await censusSheetPageUpload.waitForUploadSchedaModalButton();
  await censusSheetPageUpload.clickUploadSchedaModalButton();
};

export const uploadInvalidFile = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona un file in formato non supportato (es. MP3) e compila i parametri richiesti');
  }
  const censusSheetPageUpload = new CensusSheetPageUpload(page);
  await censusSheetPageUpload.waitForUploadModal();
  // Using a dummy mp3 file path for invalid format test
  await censusSheetPageUpload.setInputFiles('test-data/invalid_file.mp3');
};

export const clickUploadApplyButton = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Tenta di procedere all’upload del file');
  }
  const censusSheetPageUpload = new CensusSheetPageUpload(page);
  await censusSheetPageUpload.waitForUploadApplyButton();
  await censusSheetPageUpload.clickUploadApplyButton();
};