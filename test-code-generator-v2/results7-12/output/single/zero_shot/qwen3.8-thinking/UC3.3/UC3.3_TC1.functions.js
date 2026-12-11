import { expect } from '@playwright/test';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

import {
  step1_loginAndVerifyDashboard,
  step2_openCensusSheetSection
} from '../UC3/UC3_TC1.functions.js';

export const step1_preconditionLoginAndOpenCensusSheet = async (page, reporter) => {
  await step1_loginAndVerifyDashboard(page, null);
  await step2_openCensusSheetSection(page, null);

  if (reporter) {
    reporter.addStep('Precondizione soddisfatta: utente autenticato e sezione schede censimento aperta', true);
  }
};

export const step2_clickUploadButton = async (page, reporter) => {
  const uploadPage = new CensusSheetPageUpload(page);
  await uploadPage.waitForUploadSchedaModalButton();
  await uploadPage.clickUploadSchedaModalButton();
  await expect(uploadPage.fileInput).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Finestra di caricamento aperta correttamente, campo file visibile', true);
  }
};

export const step3_uploadValidSheet = async (page, reporter) => {
  const uploadPage = new CensusSheetPageUpload(page);
  await uploadPage.uploadValidSheet();
  await uploadPage.waitForUploadApplyButton();

  if (reporter) {
    reporter.addStep('File XML valido selezionato e accettato dal sistema, pulsante Applica visibile', true);
  }
};

export const step4_confirmUpload = async (page, reporter) => {
  const uploadPage = new CensusSheetPageUpload(page);
  await uploadPage.clickUploadApplyButton();
  await expect(uploadPage.uploadSuccessMessage).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('File caricato con successo, messaggio di conferma visibile', true);
  }
};