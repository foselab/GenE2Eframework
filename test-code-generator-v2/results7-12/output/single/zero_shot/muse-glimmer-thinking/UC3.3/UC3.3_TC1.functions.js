import { expect } from '@playwright/test';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

import { authenticateUser, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const ensurePrecondition = async (page, reporter) => {
  await authenticateUser(page, null);
  await openCensusSheetSection(page, null);
  if (reporter) {
    reporter.addStep('Precondizione UC3 eseguita: autenticazione e apertura sezione schede censimento', true);
  }
};

export const clickUploadButton = async (page, reporter) => {
  const uploadPage = new CensusSheetPageUpload(page);
  await uploadPage.waitForUploadSchedaModalButton();
  await uploadPage.clickUploadSchedaModalButton();
  await uploadPage.waitForUploadModal();
  await expect(uploadPage.fileInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Finestra di caricamento si apre correttamente', true);
  }
};

export const selectValidFile = async (page, reporter) => {
  const uploadPage = new CensusSheetPageUpload(page);
  await uploadPage.uploadValidSheet();
  await uploadPage.waitForUploadApplyButton();
  await expect(uploadPage.fileInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('File XML valido selezionato e accettato dal sistema', true);
  }
};

export const proceedUpload = async (page, reporter) => {
  const uploadPage = new CensusSheetPageUpload(page);
  await uploadPage.clickUploadApplyButton();
  await uploadPage.waitForUploadSuccess();
  await expect(uploadPage.uploadSuccessMessage).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('File caricato con successo, messaggio di conferma visibile', true);
  }
};