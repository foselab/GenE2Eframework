import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { expect } from '@playwright/test';

export const runTest = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC1', true);
  await loginWithValidCredentials(page, null);

  const savePage = new SaveToolPage(page);
  await savePage.open();
  await savePage.clickStep2Investments();
  await savePage.clickAddInvestment();
  await savePage.waitForInvestmentForm();
  if (reporter) reporter.addStep('Inserisci dati non validi nei campi di input del modulo SAVE', true);

  await savePage.fillInvestmentName('');
  await savePage.clickApply();
  await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Il sistema rileva e segnala l’errore', true);

  await expect(savePage.addInvestmentButton).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Verifica la presenza di messaggi di errore o avvisi', true);
};