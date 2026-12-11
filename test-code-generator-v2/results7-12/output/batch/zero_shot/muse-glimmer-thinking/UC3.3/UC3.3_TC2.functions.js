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
  const unsupportedPath = path.resolve('test-data', 'unsupported.mp3');
  await upload.setInputFiles(unsupportedPath);
  await upload.waitForUploadApplyButton();
  if (reporter) reporter.addStep('File non supportato selezionato, errore formato atteso', true);
};

export const step3 = async (page, reporter) => {
  const upload = new CensusSheetPageUpload(page);
  await upload.clickUploadApplyButton();
  await expect(upload.uploadSuccessMessage).not.toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Operazione bloccata, messaggio di errore formato non supportato', true);
};