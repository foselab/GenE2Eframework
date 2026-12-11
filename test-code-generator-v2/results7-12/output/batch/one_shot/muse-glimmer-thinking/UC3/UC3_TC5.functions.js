import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { insertValidCredentials, clickLogin, verifySuccessMessage } from '../UC1/UC1_TC1.functions.js';

export const preconditionUC1 = async (page, reporter) => {
  const startTime = new Date().getTime();
  await insertValidCredentials(page, null);
  await clickLogin(page, null);
  await verifySuccessMessage(page, null);
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3_TC5_ID0', 'Precondition UC1 - login', 'Utente autenticato', 'Login completato', true, '', executionTime);
  }
};

export const openCensusSection = async (page, reporter) => {
  const startTime = new Date().getTime();
  const sidebar = new SidebarPage(page);
  await sidebar.clickCensusSheetLink();
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3_TC5_ID1', 'Accedi alla sezione delle schede censimento', 'La sezione si apre correttamente', 'Sezione aperta', true, '', executionTime);
  }
};

export const performUsabilityActions = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await censusPage.searchByName('Abriola');
  await censusPage.clickSchedaColumn();
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3_TC5_ID2', 'Esegui le principali azioni previste nella sezione', 'Le operazioni sono intuitive e semplici da eseguire', 'Filtraggio e ordinamento eseguiti', true, '', executionTime);
  }
};