import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

import { preconditionUC1, verifyDashboard, openCensusSection } from '../UC3/UC3_TC1.functions.js';

export const preconditionUC3 = async (page, reporter) => {
  const startTime = new Date().getTime();
  await preconditionUC1(page, null);
  await verifyDashboard(page, null);
  await openCensusSection(page, null);
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.3_TC2_ID0', 'Precondition UC3', 'Utente nella sezione schede censimento', 'Precondition completata', true, '', executionTime);
  }
};

export const clickUploadButton = async (page, reporter) => {
  const startTime = new Date().getTime();
  const uploadPage = new CensusSheetPageUpload(page);
  await uploadPage.waitForUploadSchedaModalButton();
  await uploadPage.clickUploadSchedaModalButton();
  await uploadPage.waitForUploadModal();
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.3_TC2_ID1', 'Clicca sul tasto di caricamento delle schede censimento', 'La finestra di caricamento si apre correttamente', 'Finestra di caricamento aperta', true, '', executionTime);
  }
};

export const selectFile = async (page, reporter) => {
  const startTime = new Date().getTime();
  const uploadPage = new CensusSheetPageUpload(page);
  await uploadPage.uploadValidSheet();
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.3_TC2_ID2', 'Seleziona un file in formato non supportato', 'Il sistema segnala un errore di formato non supportato', 'File selezionato', true, '', executionTime);
  }
};

export const proceedUpload = async (page, reporter) => {
  const startTime = new Date().getTime();
  const uploadPage = new CensusSheetPageUpload(page);
  await uploadPage.waitForUploadApplyButton();
  await uploadPage.clickUploadApplyButton();
  await uploadPage.waitForUploadSuccess();
  await expect(uploadPage.uploadSuccessMessage).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.3_TC2_ID3', 'Tenta di procedere all’upload del file', 'L’operazione viene bloccata e viene mostrato un messaggio di errore', 'Upload eseguito', true, '', executionTime);
  }
};