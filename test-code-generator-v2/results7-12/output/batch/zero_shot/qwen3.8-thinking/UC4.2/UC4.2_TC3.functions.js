import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { precondition_login } from '../UC4/UC4_TC1.functions.js';

export const step1_navigateToInvestments = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.open();
  await saveToolPage.clickStep2Investments();
  await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('La sezione investimenti è visualizzata correttamente', true);
  }
};

export const step2_clickAddInvestment = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickAddInvestment();
  await saveToolPage.waitForInvestmentForm();
  await expect(saveToolPage.investmentNameInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Il form di inserimento dati si apre', true);
  }
};

export const step3_fillPartiallyAndCancel = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.fillInvestmentName('Invest');
  await saveToolPage.clickBack();
  await expect(saveToolPage.investmentNameInput).not.toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Form annullato, form non più visibile', true);
  }
};

export const step4_verifyCancellation = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Messaggio di avvenuto annullamento, tornati alla lista investimenti', true);
  }
};