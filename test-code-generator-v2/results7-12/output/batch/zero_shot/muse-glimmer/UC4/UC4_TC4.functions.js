import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { expect } from '@playwright/test';

export const runTest = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC1', true);
  await loginWithValidCredentials(page, null);

  const savePage = new SaveToolPage(page);
  await savePage.open();
  if (reporter) reporter.addStep('Esegui una serie di operazioni comuni all’interno del modulo SAVE', true);

  await savePage.clickStep2Investments();
  await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
  await savePage.clickAddInvestment();
  await savePage.waitForInvestmentForm();
  await savePage.fillValidInvestment('Test Usability');
  await savePage.clickApply();
  await savePage.clickBack();
  await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Le operazioni vengono eseguite senza difficoltà', true);

  await expect(savePage.addInvestmentButton).toBeVisible({ timeout: 10000 });
  await expect(savePage.applyButton).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Valuta la chiarezza e l’accessibilità delle funzionalità', true);
};