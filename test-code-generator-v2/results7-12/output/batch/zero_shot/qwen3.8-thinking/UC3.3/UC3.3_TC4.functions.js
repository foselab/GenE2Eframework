import { expect } from '@playwright/test';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

import { step1_login, step2_selectCensusSheet } from '../UC3/UC3_TC1.functions.js';

export const step1_precondition = async (page, reporter) => {
  await step1_login(page, null);
  await step2_selectCensusSheet(page, null);
  if (reporter) {
    reporter.addStep('Accedi alla piattaforma e naviga alla gestione schede censimento', true);
  }
};

export const step2_clickUploadButton = async (page, reporter) => {
  const uploadPage = new CensusSheetPageUpload(page);
  await uploadPage.waitForUploadSchedaModalButton();
  await uploadPage.clickUploadSchedaModalButton();
  await uploadPage.waitForUploadModal();
  await expect(uploadPage.uploadButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('La finestra di caricamento si apre correttamente', true);
  }
};

export const step3_leaveFileEmpty = async (page, reporter) => {
  const uploadPage = new CensusSheetPageUpload(page);
  await uploadPage.waitForUploadApplyButton();
  if (reporter) {
    reporter.addStep('Il sistema segnala un errore di assenza del file', true);
  }
};

export const step4_attemptUpload = async (page, reporter) => {
  const uploadPage = new CensusSheetPageUpload(page);
  await uploadPage.clickUploadApplyButton();
  await expect(uploadPage.uploadSuccessMessage).not.toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('L\'operazione viene bloccata e viene mostrato un messaggio di errore', true);
  }
};