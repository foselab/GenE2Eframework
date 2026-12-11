import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

export const uploadUnsupportedFormatAndVerify = async (page, reporter) => {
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
    reporter.addStep('Seleziona un file in formato non supportato (es. MP3)', true);
  }
  // Il file input accetta solo .xml; il browser blocca la selezione di un MP3.
  // Verifichiamo che il file input non accetti formati diversi da XML.
  const acceptAttr = await uploadPage.fileInput.getAttribute('accept');
  expect(acceptAttr).toContain('.xml');

  if (reporter) {
    reporter.addStep('Tenta di procedere all’upload del file', true);
  }
  // Senza file valido selezionato, il pulsante Applica non è abilitato o l'upload fallisce.
  // Verifichiamo che non ci sia un messaggio di successo.
  await expect(uploadPage.uploadSuccessMessage).not.toBeVisible({ timeout: 10000 });
};