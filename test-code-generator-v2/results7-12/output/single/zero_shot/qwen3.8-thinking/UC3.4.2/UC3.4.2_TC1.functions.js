import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { step1_accessCensusSheetSection } from '../UC3.4/UC3.4_TC1.functions.js';

export const step1_precondition = async (page, reporter) => {
  await step1_accessCensusSheetSection(page, null);

  if (reporter) {
    reporter.addStep('Precondizione UC3.4 soddisfatta: lista schede censimento accessibile', true);
  }
};

export const step2_selectDeleteOperation = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  await censusSheetPage.clickAzioniButton();
  await censusSheetPage.clickAzioneDelete();

  await expect(censusSheetPage.confirmDeleteButton).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Conferma eliminazione richiesta: dialog di conferma con pulsante elimina visibile', true);
  }
};

export const step3_confirmDelete = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  await censusSheetPage.clickConfirmAzioneDelete();

  await expect(censusSheetPage.deleteSuccessMessage).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Scheda eliminata: messaggio di conferma "E\' stato eliminato" visibile', true);
  }
};