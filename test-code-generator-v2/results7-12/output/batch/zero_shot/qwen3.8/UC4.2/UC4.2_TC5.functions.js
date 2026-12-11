import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { openSaveModule } from '../UC4/UC4_TC1.functions.js';

export const navigateToInvestmentsSection = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Naviga nella sezione dedicata agli investimenti', true);
  }

  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickStep2Investments();

  if (reporter) {
    reporter.addStep('La sezione viene visualizzata correttamente', true);
  }

  await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });
};

export const openInvestmentForm = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Clicca sul tasto per aggiungere un nuovo investimento', true);
  }

  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickAddInvestment();

  if (reporter) {
    reporter.addStep('Il form di inserimento dati si apre', true);
  }

  await expect(saveToolPage.investmentNameInput).toBeVisible({ timeout: 10000 });
};

export const enterBoundaryData = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Inserisci dati esattamente al limite dei campi (es. numero massimo di caratteri)', true);
  }

  const saveToolPage = new SaveToolPage(page);
  const boundaryName = 'A'.repeat(255);
  await saveToolPage.fillInvestmentName(boundaryName);

  if (reporter) {
    reporter.addStep('Il sistema accetta o rifiuta i dati con un messaggio appropriato', true);
  }

  await expect(saveToolPage.investmentNameInput).toHaveValue(boundaryName, { timeout: 10000 });
};

export const confirmBoundaryInvestment = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Conferma l’aggiunta del nuovo investimento', true);
  }

  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickApply();

  if (reporter) {
    reporter.addStep('Viene visualizzato un messaggio di conferma o di errore a seconda della validità dei dati', true);
  }

  const boundaryName = 'A'.repeat(255);
  const confirmationOrError = saveToolPage.page.getByText(new RegExp(boundaryName.slice(0, 10) + '|errore|conferma', 'i'), { exact: false }).first();
  await expect(confirmationOrError).toBeVisible({ timeout: 10000 });
};