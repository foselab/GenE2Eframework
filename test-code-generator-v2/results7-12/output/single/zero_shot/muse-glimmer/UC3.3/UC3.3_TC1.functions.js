import { expect } from '@playwright/test';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

import { preconditionUC1, clickCensusSheetMenu } from '../UC3/UC3_TC1.functions.js';

export const precondition = async (page, reporter) => {
  await preconditionUC1(page, null);
  await clickCensusSheetMenu(page, null);
  if (reporter) {
    reporter.addStep('Precondizione UC3: utente autenticato e pagina schede censimento aperta', true);
  }
};

export const clickUploadButton = async (page, reporter) => {
  const uploadPage = new CensusSheetPageUpload(page);
  await uploadPage.waitForUploadSchedaModalButton();
  await uploadPage.clickUploadSchedaModalButton();
  await uploadPage.waitForUploadModal();
  await expect(uploadPage.fileInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Clicca sul tasto di caricamento delle schede censimento - finestra di caricamento aperta', true);
  }
};

export const selectValidFile = async (page, reporter) => {
  const uploadPage = new CensusSheetPageUpload(page);
  await uploadPage.uploadValidSheet();
  await uploadPage.waitForUploadApplyButton();
  if (reporter) {
    reporter.addStep('Seleziona il file XML valido test-data/SchedaCensimentoV2_Esempio1.xml - file accettato', true);
  }
};

export const proceedUpload = async (page, reporter) => {
  const uploadPage = new CensusSheetPageUpload(page);
  await uploadPage.clickUploadApplyButton();
  await uploadPage.waitForUploadSuccess();
  await expect(uploadPage.uploadSuccessMessage).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Procedi all’upload del file - barra di caricamento appare e file caricato con successo', true);
  }
};