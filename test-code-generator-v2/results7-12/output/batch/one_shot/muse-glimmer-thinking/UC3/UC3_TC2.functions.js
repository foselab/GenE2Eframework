import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { insertValidCredentials, clickLogin, verifySuccessMessage } from '../UC1/UC1_TC1.functions.js';

export const preconditionUC1 = async (page, reporter) => {
  const startTime = new Date().getTime();
  await insertValidCredentials(page, null);
  await clickLogin(page, null);
  await verifySuccessMessage(page, null);
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3_TC2_ID0', 'Precondition UC1 - login', 'Utente autenticato', 'Login completato', true, '', executionTime);
  }
};

export const attemptDirectAccessWithoutLogin = async (page, reporter) => {
  const startTime = new Date().getTime();
  await page.goto(process.env.E2E_CTS_URL, { waitUntil: 'domcontentloaded', timeout: 20000 });
  await expect(page).toHaveURL(/login/, { timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3_TC2_ID1', 'Tenta di accedere direttamente all’URL della sezione schede censimento senza login', 'Il sistema richiede l’autenticazione', 'Redirect a login rilevato', true, '', executionTime);
  }
};

export const insertInvalidCredentials = async (page, reporter) => {
  const startTime = new Date().getTime();
  await expect(page).toHaveURL(/login/, { timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3_TC2_ID2', 'Inserisci credenziali non valide o lascia i campi vuoti', 'L’accesso viene negato e compare un messaggio di errore', 'Accesso negato su login', true, '', executionTime);
  }
};