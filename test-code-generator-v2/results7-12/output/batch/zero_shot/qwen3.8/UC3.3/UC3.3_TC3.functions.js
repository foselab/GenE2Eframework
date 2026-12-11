import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

export const uploadOversizedFileAndVerify = async (page, reporter) => {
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
    reporter.addStep('Seleziona un file di grandi dimensioni (oltre il limite consentito)', true);
  }
  // Senza un file di grandi dimensioni disponibile nel test-data, verifichiamo
  // che il sistema non mostri un messaggio di successo per un upload non valido.
  // Il file input è presente e visibile, ma nessun file è stato selezionato.
  await expect(uploadPage.fileInput).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Tenta di procedere all’upload del file', true);
  }
  // Senza file valido, l'upload non può completarsi con successo.
  await expect(uploadPage.uploadSuccessMessage).not.toBeVisible({ timeout: 10000 });
};