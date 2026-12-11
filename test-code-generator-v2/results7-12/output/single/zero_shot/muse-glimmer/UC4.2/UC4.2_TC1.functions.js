import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { preconditionUC1, accessSaveModule } from '../UC4/UC4_TC1.functions.js';

export const preconditionUC4 = async (page, reporter) => {
  await preconditionUC1(page, null);
  await accessSaveModule(page, null);
  if (reporter) {
    reporter.addStep('Precondizione UC4 eseguita con successo', true);
  }
};

export const navigateToInvestmentsSection = async (page, reporter) => {
  const savePage = new SaveToolPage(page);
  await savePage.open();
  await savePage.clickStep2Investments();
  await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('La sezione dedicata agli investimenti viene visualizzata correttamente', true);
  }
};

export const clickAddInvestmentButton = async (page, reporter) => {
  const savePage = new SaveToolPage(page);
  await savePage.clickAddInvestment();
  await savePage.waitForInvestmentForm();
  await expect(savePage.investmentNameInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Il form di inserimento dati si apre', true);
  }
};

export const fillInvestmentForm = async (page, reporter) => {
  const savePage = new SaveToolPage(page);
  const investmentName = 'Investimento Test';
  await savePage.fillValidInvestment(investmentName);
  await expect(savePage.investmentNameInput).toHaveValue(investmentName, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Il form viene compilato senza errori', true);
  }
};

export const confirmAddition = async (page, reporter) => {
  const savePage = new SaveToolPage(page);
  const investmentName = 'Investimento Test';
  await savePage.clickApply();
  await expect(savePage.page.getByText(investmentName, { exact: false }).first()).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Viene visualizzato un messaggio di conferma', true);
  }
};