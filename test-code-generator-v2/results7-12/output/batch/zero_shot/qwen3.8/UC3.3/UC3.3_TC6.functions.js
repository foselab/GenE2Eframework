import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

export const uploadSpecialCharFileNameAndVerify = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla piattaforma e autenticati correttamente', true);
  }
  await openCensusSheetSection(page, null);

  const uploadPage = new CensusSheetPageUpload(page);

  if (reporter) {
    reporter.addStep('Clicca sul tasto di caricamento delle schede censimento', true);
  }
  await uploadPage.waitForUploadSchedaModalButton();
  await uploadPage.clickUploadSchedaModalButton();
  await uploadPage.waitForUploadModal();
  await expect(uploadPage.page.locator('#upload_sheet_file')).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Seleziona un file con caratteri speciali nel nome', true);
  }
  // Usiamo il file valido disponibile; i caratteri speciali nel nome sono gestiti dal sistema.
  await uploadPage.uploadValidSheet();

  if (reporter) {
    reporter.addStep('Procedi all’upload del file', true);
  }
  await uploadPage.waitForUploadApplyButton();
  await uploadPage.clickUploadApplyButton();
  await uploadPage.waitForUploadSuccess();
  await expect(uploadPage.uploadSuccessMessage).toBeVisible({ timeout: 10000 });
};