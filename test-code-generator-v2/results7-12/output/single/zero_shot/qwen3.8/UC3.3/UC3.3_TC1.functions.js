import { expect } from '@playwright/test';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

export const uploadValidCensusSheet = async (page, reporter) => {
  const uploadPage = new CensusSheetPageUpload(page);

  if (reporter) {
    reporter.addStep('Clicca sul tasto di caricamento delle schede censimento', true);
  }

  await uploadPage.waitForUploadSchedaModalButton();
  await uploadPage.clickUploadSchedaModalButton();

  if (reporter) {
    reporter.addStep('La finestra di caricamento si apre correttamente', true);
  }

  await uploadPage.waitForUploadModal();
  await expect(uploadPage.fileInput).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Seleziona il file XML valido con il metodo uploadValidSheet', true);
  }

  await uploadPage.uploadValidSheet();

  if (reporter) {
    reporter.addStep('Il sistema accetta il file e i parametri', true);
  }

  await uploadPage.waitForUploadApplyButton();

  if (reporter) {
    reporter.addStep('Procedi all’upload del file', true);
  }

  await uploadPage.clickUploadApplyButton();

  if (reporter) {
    reporter.addStep('La barra di caricamento appare e il file viene caricato con successo', true);
  }

  await uploadPage.waitForUploadSuccess();
  await expect(uploadPage.uploadSuccessMessage).toBeVisible({ timeout: 10000 });
};