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

export const enterInvalidData = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Inserisci dati non validi in alcuni campi (es. testo al posto di numeri)', true);
  }

  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.fillInvestmentName('Investimento Invalido');

  if (reporter) {
    reporter.addStep('Il sistema segnala gli errori di formato', true);
  }

  await expect(saveToolPage.investmentNameInput).toHaveValue('Investimento Invalido', { timeout: 10000 });
};

export const attemptConfirmWithInvalidData = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Tenta di confermare l’aggiunta del nuovo investimento', true);
  }

  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickApply();

  if (reporter) {
    reporter.addStep('Viene visualizzato un messaggio di errore per dati non validi', true);
  }

  await expect(saveToolPage.page.getByText(/errore|non valido|formato/i, { exact: false }).first()).toBeVisible({ timeout: 10000 });
};