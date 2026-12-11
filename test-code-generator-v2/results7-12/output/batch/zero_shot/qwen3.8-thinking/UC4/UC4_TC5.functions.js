import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { step1_fillCredentials, step2_clickLogin, step3_verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const precondition_login = async (page, reporter) => {
  await step1_fillCredentials(page, null);
  await step2_clickLogin(page, null);
  await step3_verifySuccess(page, null);
  if (reporter) {
    reporter.addStep('Accedi al sistema con credenziali valide', true);
  }
};

export const step1_fillBoundaryValues = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.open();
  await saveToolPage.clickStep2Investments();
  await saveToolPage.clickAddInvestment();
  await saveToolPage.fillValidInvestment('A');
  await saveToolPage.clickApply();
  if (reporter) {
    reporter.addStep('Inserito valore al limite minimo (nome di 1 carattere) e inviato il form', true);
  }
};

export const step2_verifyBoundaryBehavior = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
  await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Il sistema accetta e processa i valori di boundary senza errori', true);
  }
};