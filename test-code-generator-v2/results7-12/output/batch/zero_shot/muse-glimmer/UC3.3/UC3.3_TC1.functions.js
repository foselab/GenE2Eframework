import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

import { accessCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

export const runTest = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC3', true);
  await accessCensusSheetSection(page, reporter);

  const uploadPage = new CensusSheetPageUpload(page);
  const censusPage = new CensusSheetPage(page);

  if (reporter) reporter.addStep('Clicca sul tasto di caricamento delle schede censimento', false);
  await uploadPage.waitForUploadSchedaModalButton();
  await uploadPage.clickUploadSchedaModalButton();
  await uploadPage.waitForUploadModal();
  if (reporter) reporter.addStep('La finestra di caricamento si apre correttamente', true);

  if (reporter) reporter.addStep('Seleziona il file XML valido con il metodo uploadValidSheet', false);
  await uploadPage.uploadValidSheet();
  if (reporter) reporter.addStep('Il sistema accetta il file e i parametri', true);

  if (reporter) reporter.addStep('Procedi all’upload del file', false);
  await uploadPage.waitForUploadApplyButton();
  await uploadPage.clickUploadApplyButton();
  await uploadPage.waitForUploadSuccess();
  await expect(uploadPage.uploadSuccessMessage).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('La barra di caricamento appare e il file viene caricato con successo', true);
};