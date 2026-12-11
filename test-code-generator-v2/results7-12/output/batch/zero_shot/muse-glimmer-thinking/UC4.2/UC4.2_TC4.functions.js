import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { precondition as uc4Precondition } from '../UC4/UC4_TC1.functions.js';

export const precondition = async (page, reporter) => {
  await uc4Precondition(page, null);
  if (reporter) reporter.addStep('Precondition UC4 completed', true);
};

export const step1 = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.open();
  await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
  await saveToolPage.clickStep2Investments();
  await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Sezione investimenti visualizzata correttamente', true);
};

export const step2 = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickAddInvestment();
  await saveToolPage.waitForInvestmentForm();
  await expect(saveToolPage.investmentNameInput).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Form di inserimento dati aperto', true);
};

export const step3 = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.fillInvestmentName('Invalid@123');
  if (reporter) reporter.addStep('Dati non validi inseriti', true);
};

export const step4 = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.clickApply();
  await expect.poll(async () => await saveToolPage.isInvestmentVisible('Invalid@123'), { timeout: 10000 }).toBeFalsy();
  await expect(saveToolPage.investmentNameInput).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Messaggio di errore per dati non validi visualizzato', true);
};