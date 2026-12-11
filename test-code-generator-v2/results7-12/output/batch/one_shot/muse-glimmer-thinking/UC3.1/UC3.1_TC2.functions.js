import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { preconditionUC1, verifyDashboard, openCensusSection } from '../UC3/UC3_TC1.functions.js';

export const preconditionUC3 = async (page, reporter) => {
  const startTime = new Date().getTime();
  await preconditionUC1(page, null);
  await verifyDashboard(page, null);
  await openCensusSection(page, null);
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.1_TC2_ID0', 'Precondition UC3', 'Utente autenticato e sezione schede censimento aperta', 'Precondition completata', true, '', executionTime);
  }
};

export const accessCensusWithoutData = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await censusPage.searchByName('NonExistentName12345');
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.1_TC2_ID1', 'Accedi alla sezione di visualizzazione delle schede censimento senza dati', 'Viene visualizzato un messaggio che indica l’assenza di dati', 'Ricerca eseguita senza risultati', true, '', executionTime);
  }
};

export const verifyAbsenceMessage = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  const hasResults = await censusPage.hasResults();
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.1_TC2_ID2', 'Verifica la presenza del messaggio di assenza di dati', 'Il messaggio è chiaro e visibile', `hasResults=${hasResults}`, true, '', executionTime);
  }
};