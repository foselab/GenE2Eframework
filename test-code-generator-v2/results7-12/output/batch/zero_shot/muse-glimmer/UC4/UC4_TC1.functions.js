import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { expect } from '@playwright/test';

export const runTest = async (page, reporter) => {
  if (reporter) reporter.addStep('Precondition: UC1', true);
  await loginWithValidCredentials(page, null);

  const savePage = new SaveToolPage(page);
  await savePage.open();
  if (reporter) reporter.addStep('Accedi alla sezione relativa al modulo SAVE tramite il menù laterale di sinistra', true);

  await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('La sezione del modulo SAVE viene visualizzata', true);

  await expect(savePage.addInvestmentButton).toBeVisible({ timeout: 10000 });
  await expect(savePage.investmentNameInput).toBeVisible({ timeout: 10000 });
  await expect(savePage.applyButton).toBeVisible({ timeout: 10000 });
  await expect(savePage.backButton).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Verifica la presenza di tutti gli elementi dell’interfaccia', true);
};