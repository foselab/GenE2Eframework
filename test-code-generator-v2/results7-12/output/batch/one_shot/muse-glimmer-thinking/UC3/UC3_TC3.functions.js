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
    reporter.addStep('UC3_TC3_ID0', 'Precondition UC1 - login', 'Utente autenticato', 'Login completato', true, '', executionTime);
  }
};

export const verifyDashboard = async (page, reporter) => {
  const startTime = new Date().getTime();
  const sidebar = new SidebarPage(page);
  await expect(sidebar.dashboardLink).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3_TC3_ID1', 'Accedi alla piattaforma e autenticati', 'La dashboard principale viene visualizzata', 'Dashboard visibile', true, '', executionTime);
  }
};

export const modifyUrlWithSpecialChars = async (page, reporter) => {
  const startTime = new Date().getTime();
  await page.goto(process.env.E2E_CTS_URL + '?q=<>&', { waitUntil: 'domcontentloaded', timeout: 20000 });
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3_TC3_ID2', 'Modifica manualmente l’URL del menù laterale aggiungendo caratteri speciali', 'Il sistema gestisce correttamente i caratteri speciali e apre la sezione', 'Sezione aperta con caratteri speciali', true, '', executionTime);
  }
};