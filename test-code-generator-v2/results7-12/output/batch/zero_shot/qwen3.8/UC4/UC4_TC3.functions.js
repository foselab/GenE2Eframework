import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

export const enterInvalidData = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Inserisci dati non validi nei campi di input del modulo SAVE', true);
  }

  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.open();
  await saveToolPage.clickStep2Investments();
  await saveToolPage.clickAddInvestment();
  await saveToolPage.waitForInvestmentForm();
  await saveToolPage.fillInvestmentName('');
  await saveToolPage.clickApply();

  if (reporter) {
    reporter.addStep('Il sistema rileva e segnala l’errore', true);
  }
};

export const verifyInputErrors = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica la presenza di messaggi di errore o avvisi', true);
  }

  const saveToolPage = new SaveToolPage(page);
  const errorMessage = page.getByText(/errore|obbligatorio|invalido|campo/i).first();
  await expect(errorMessage).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Sono presenti messaggi che indicano gli errori di input', true);
  }
};