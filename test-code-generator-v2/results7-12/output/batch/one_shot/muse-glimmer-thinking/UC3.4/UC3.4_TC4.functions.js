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
    reporter.addStep('UC3.4_TC4_ID0', 'Precondition UC3', 'Sezione schede censimento aperta', 'Precondition completata', true, '', executionTime);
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
    reporter.addStep('UC3.4_TC4_ID1', 'Accedi alla sezione delle schede censimento', 'La lista delle schede censimento è visibile', `Righe visibili: ${count}`, true, '', executionTime);
  }
};

export const selectMultipleActions = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickAzioniButton();
  await censusPage.clickAzioneDownload();
  await censusPage.clickAzioneEdit();
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4_TC4_ID2', 'Seleziona più azioni sulla stessa scheda', 'Il sistema esegue le azioni selezionate correttamente', 'Azioni multiple eseguite', true, '', executionTime);
  }
};