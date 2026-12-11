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

export const step1_fillInvalidData = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.open();
  await saveToolPage.clickStep2Investments();
  await saveToolPage.clickAddInvestment();
  await saveToolPage.waitForInvestmentForm();
  await saveToolPage.fillInvestmentName('');
  await saveToolPage.clickApply();
  if (reporter) {
    reporter.addStep('Inserito un nome vuoto (dato non valido) e inviato il form', true);
  }
};

export const step2_verifyErrors = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await expect(saveToolPage.investmentNameInput).toBeVisible({ timeout: 10000 });
  await expect(saveToolPage.investmentNameInput).toHaveValue('', { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Il sistema segnala l\'errore: il form resta aperto con il campo nome vuoto', true);
  }
};