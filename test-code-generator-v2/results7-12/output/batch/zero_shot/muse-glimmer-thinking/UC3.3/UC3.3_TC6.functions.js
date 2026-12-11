import path from 'path';

import { precondition as uc3Precondition, step1 as uc3Step1, step2 as uc3Step2 } from '../UC3/UC3_TC1.functions.js';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

import { expect } from '@playwright/test';

export const precondition = async (page, reporter) => {
  await uc3Precondition(page, null);
  await uc3Step1(page, null);
  await uc3Step2(page, null);
  if (reporter) reporter.addStep('Precondition UC3 completata: utente loggato e su pagina schede censimento', true);
};

export const step1 = async (page, reporter) => {
  const upload = new CensusSheetPageUpload(page);
  await upload.waitForUploadSchedaModalButton();
  await upload.clickUploadSchedaModalButton();
  await upload.waitForUploadModal();
  if (reporter) reporter.addStep('Finestra di caricamento aperta correttamente', true);
};

export const step2 = async (page, reporter) => {
  const upload = new CensusSheetPageUpload(page);
  const specialPath = path.resolve('test-data', 'file_special_chars.xml');
  await upload.setInputFiles(specialPath);
  await upload.waitForUploadApplyButton();
  if (reporter) reporter.addStep('File con caratteri speciali selezionato, sistema gestisce nome', true);
};

export const step3 = async (page, reporter) => {
  const upload = new CensusSheetPageUpload(page);
  await upload.clickUploadApplyButton();
  await upload.waitForUploadSuccess();
  await expect(upload.uploadSuccessMessage).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('File caricato con successo con caratteri speciali gestiti', true);
};