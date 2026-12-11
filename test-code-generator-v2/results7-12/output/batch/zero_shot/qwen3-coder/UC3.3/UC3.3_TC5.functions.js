import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

export const clickUploadButton = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Clicca sul tasto di caricamento delle schede censimento');
  }
  const censusSheetPageUpload = new CensusSheetPageUpload(page);
  await censusSheetPageUpload.waitForUploadSchedaModalButton();
  await censusSheetPageUpload.clickUploadSchedaModalButton();
};

export const uploadLongFileName = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona un file con nome troppo lungo e compila i parametri richiesti');
  }
  const censusSheetPageUpload = new CensusSheetPageUpload(page);
  await censusSheetPageUpload.waitForUploadModal();
  // Using a dummy long filename for edge case test
  await censusSheetPageUpload.setInputFiles('test-data/very_long_filename_that_exceeds_the_maximum_allowed_length_for_file_names_in_this_system.xml');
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
    reporter.addStep('Il file viene caricato con successo con un nome adatto');
  }
  const censusSheetPageUpload = new CensusSheetPageUpload(page);
  await censusSheetPageUpload.waitForUploadSuccess();
};