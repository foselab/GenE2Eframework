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
    reporter.addStep('UC3.4_TC3_ID0', 'Precondition UC3', 'Sezione schede censimento aperta', 'Precondition completata', true, '', executionTime);
  }
};

export const accessCensusSectionLimited = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  const count = await censusPage.getRowsCount();
  await expect(count).toBeGreaterThan(0);
  await expect(censusPage.actionDropdown).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4_TC3_ID1', 'Accedi alla sezione con utente senza permessi', 'Lista visibile ma azioni limitate', `Righe visibili: ${count}`, true, '', executionTime);
  }
};

export const attemptActionWithoutPermission = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickAzioniButton();
  await expect(censusPage.freezeOption).not.toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.4_TC3_ID2', 'Tenta azione con permessi superiori', 'Sistema nega accesso e mostra messaggio', 'Accesso negato confermato', true, '', executionTime);
  }
};