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
    reporter.addStep('UC3_TC4_ID0', 'Precondition UC1 - login', 'Utente autenticato', 'Login completato', true, '', executionTime);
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
    reporter.addStep('UC3_TC4_ID1', 'Accedi alla sezione delle schede censimento', 'La sezione si apre correttamente', 'Sezione aperta', true, '', executionTime);
  }
};

export const verifyElementsPresence = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  await expect(censusPage.azioniColumn).toBeVisible({ timeout: 10000 });
  const rowsCount = await censusPage.getRowsCount();
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3_TC4_ID2', 'Verifica la presenza di tutti gli elementi previsti', 'Tutti gli elementi sono presenti e funzionano come previsto', `Elementi presenti, righe: ${rowsCount}`, true, '', executionTime);
  }
};