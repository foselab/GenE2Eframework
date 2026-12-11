import { expect } from '@playwright/test';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

export const openUploadModal = async (page, reporter) => {
  const censusSheetPageUpload = new CensusSheetPageUpload(page);

  await censusSheetPageUpload.waitForUploadSchedaModalButton();
  await censusSheetPageUpload.clickUploadSchedaModalButton();
  await censusSheetPageUpload.waitForUploadModal();

  await expect(censusSheetPageUpload.uploadButton).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('La finestra di caricamento della scheda è aperta', true);
  }
};

export const uploadValidSheetFile = async (page, reporter) => {
  const censusSheetPageUpload = new CensusSheetPageUpload(page);

  await censusSheetPageUpload.uploadValidSheet();

  await censusSheetPageUpload.waitForUploadApplyButton();

  if (reporter) {
    reporter.addStep('Il file XML valido è selezionato nel form di caricamento', true);
  }
};

export const proceedWithUpload = async (page, reporter) => {
  const censusSheetPageUpload = new CensusSheetPageUpload(page);

  await censusSheetPageUpload.waitForUploadApplyButton();
  await censusSheetPageUpload.clickUploadApplyButton();

  await expect(censusSheetPageUpload.uploadSuccessMessage).toBeVisible({ timeout: 30000 });

  if (reporter) {
    reporter.addStep('Il caricamento è completato con il messaggio di successo', true);
  }
};
