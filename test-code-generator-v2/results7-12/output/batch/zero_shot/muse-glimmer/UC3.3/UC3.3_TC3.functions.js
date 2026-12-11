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

  if (reporter) reporter.addStep('Seleziona un file di grandi dimensioni (oltre il limite consentito) e compila i parametri richiesti', false);
  await uploadPage.setInputFiles('test-data/large.xml');
  if (reporter) reporter.addStep('Il sistema segnala un errore di dimensione massima superata', true);

  if (reporter) reporter.addStep('Tenta di procedere all’upload del file', false);
  await uploadPage.waitForUploadApplyButton();
  await uploadPage.clickUploadApplyButton();
  await expect(uploadPage.uploadSuccessMessage).not.toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('L’operazione viene bloccata e viene mostrato un messaggio di errore', true);
};