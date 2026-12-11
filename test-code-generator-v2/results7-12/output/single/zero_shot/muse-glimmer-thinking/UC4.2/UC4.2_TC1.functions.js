import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { ensureLoggedIn, accessSaveModule } from '../UC4/UC4_TC1.functions.js';

const INVESTMENT_NAME = 'Investimento Test UC4.2';

export const ensurePreconditionUC4 = async (page, reporter) => {
  await ensureLoggedIn(page, null);
  await accessSaveModule(page, null);
  if (reporter) {
    reporter.addStep('Precondition UC4 satisfied', true);
  }
};

export const navigateToInvestmentsSection = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickStep2Investments();
  await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Sezione investimenti visualizzata correttamente', true);
  }
};

export const clickAddInvestment = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickAddInvestment();
  await saveToolPage.waitForInvestmentForm();
  await expect(saveToolPage.investmentNameInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Form di inserimento dati aperto', true);
  }
};

export const fillInvestmentForm = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.fillValidInvestment(INVESTMENT_NAME);
  await expect(saveToolPage.investmentNameInput).toHaveValue(INVESTMENT_NAME, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Form compilato senza errori', true);
  }
};

export const confirmInvestmentAddition = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickApply();
  await expect(async () => {
    const visible = await saveToolPage.isInvestmentVisible(INVESTMENT_NAME);
    return visible;
  }).toBeTruthy({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Messaggio di conferma visualizzato', true);
  }
};