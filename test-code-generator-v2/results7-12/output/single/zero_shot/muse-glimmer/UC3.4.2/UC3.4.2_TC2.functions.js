import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { preconditionUC3 } from '../UC3.4/UC3.4_TC1.functions.js';

export const preconditionUC3_2 = async (page, reporter) => {
  await preconditionUC3(page, reporter);
  if (reporter) {
    reporter.addStep('Precondizione UC3.4 eseguita: autenticazione e apertura sezione schede censimento', true);
  }
};

export const selectDeleteOperation = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickAzioneDelete();
  await expect(censusPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Conferma eliminazione richiesta dopo selezione operazione di cancellazione', true);
  }
};

export const cancelDeletion = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickCancelAzioneDelete();
  await expect(censusPage.page.locator('table tbody tr').first()).toBeVisible({ timeout: 10000 });
  const rows = await censusPage.getRowsCount();
  await expect(rows).toBeGreaterThan(0);
  if (reporter) {
    reporter.addStep(`Eliminazione annullata, scheda rimane integra con ${rows} righe in lista`, true);
  }
};