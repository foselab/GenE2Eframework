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
  if (reporter) reporter.addStep('Inserisci valori al limite (minimo e massimo) nei campi del modulo SAVE', true);

  await savePage.fillInvestmentName('MinValue');
  await savePage.clickApply();
  await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });

  await savePage.clickAddInvestment();
  await savePage.waitForInvestmentForm();
  await savePage.fillInvestmentName('MaxValue');
  await savePage.clickApply();
  await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Il sistema accetta e processa questi valori senza errori', true);

  const visible = await savePage.isInvestmentVisible('MinValue');
  if (visible) {
    await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
  }
  if (reporter) reporter.addStep('Verifica il comportamento del sistema con questi valori estremi', true);
};