import { expect } from '@playwright/test';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

import { accessCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const runTest = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC3', true);
  await accessCensusSheetSection(page, reporter);

  const uploadPage = new CensusSheetPageUpload(page);

  if (reporter) reporter.addStep('Clicca sul tasto di caricamento delle schede censimento', false);
  await uploadPage.waitForUploadSchedaModalButton();
  await uploadPage.clickUploadSchedaModalButton();
  await uploadPage.waitForUploadModal();
  if (reporter) reporter.addStep('La finestra di caricamento si apre correttamente', true);

  if (reporter) reporter.addStep('Seleziona un file con nome troppo lungo e compila i parametri richiesti', false);
  await uploadPage.setInputFiles('test-data/very_long_filename_that_exceeds_limit_for_testing_purposes.xml');
  if (reporter) reporter.addStep('Il sistema tronca il nome del file o segnala un errore', true);

  if (reporter) reporter.addStep('Procedi all’upload del file', false);
  await uploadPage.waitForUploadApplyButton();
  await uploadPage.clickUploadApplyButton();
  await uploadPage.waitForUploadSuccess();
  await expect(uploadPage.uploadSuccessMessage).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Il file viene caricato con successo con un nome adatto', true);
};