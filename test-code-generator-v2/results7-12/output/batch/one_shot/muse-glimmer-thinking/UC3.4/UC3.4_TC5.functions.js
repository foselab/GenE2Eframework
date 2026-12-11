import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { preconditionUC1, verifyDashboard, openCensusSection } from '../UC3/UC3_TC1.functions.js';

export const precondition = async (page, reporter) => {
  const startTime = new Date().getTime();
  await preconditionUC1(page, null);
  await verifyDashboard(page, null);
  await openCensusSection(page, null);
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4_TC5_ID0', 'Precondition UC3', 'Sezione schede censimento aperta', 'Precondition completata', true, '', executionTime);
  }
};

export const accessCensusSection = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  const count = await censusPage.getRowsCount();
  await expect(count).toBeGreaterThan(0);
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4_TC5_ID1', 'Accedi alla sezione delle schede censimento', 'La lista delle schede censimento è visibile', `Righe visibili: ${count}`, true, '', executionTime);
  }
};

export const cancelSelectedAction = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickAzioniButton();
  await censusPage.clickAzioneDelete();
  await censusPage.clickCancelAzioneDelete();
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4_TC5_ID2', 'Seleziona un’azione e poi annulla la selezione', 'Il sistema annulla l’azione senza errori', 'Annullamento riuscito', true, '', executionTime);
  }
};