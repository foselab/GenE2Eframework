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
    reporter.addStep('UC3.1_TC1_ID0', 'Precondition UC3', 'Utente autenticato e sezione schede censimento aperta', 'Precondition completata', true, '', executionTime);
  }
};

export const accessCensusSection = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.1_TC1_ID1', 'Accedi alla sezione di visualizzazione delle schede censimento', 'La tabella con le informazioni viene visualizzata correttamente', 'Search input visibile', true, '', executionTime);
  }
};

export const sortByColumn = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickSchedaColumn();
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.1_TC1_ID2', 'Seleziona una colonna per l’ordinamento e clicca sul nome della colonna', 'Le righe vengono ordinate in base alla selezione', 'Colonna Scheda cliccata', true, '', executionTime);
  }
};

export const scrollColumns = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.schedaColumn).toBeVisible({ timeout: 10000 });
  await expect(censusPage.azioniColumn).toBeVisible({ timeout: 10000 });
  await expect(censusPage.proprietarioColumn).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.1_TC1_ID3', 'Scorri lateralmente per visualizzare tutte le colonne', 'Tutte le colonne sono visibili e scorrevoli', 'Colonne visibili', true, '', executionTime);
  }
};