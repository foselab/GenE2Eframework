import { test, expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const insertInvalidData = async (page, reporter) => {
  await loginWithValidCredentials(page, null);
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.open();
  await saveToolPage.clickStep2Investments();
  await saveToolPage.clickAddInvestment();
  await saveToolPage.fillInvestmentName('Invalid name');
  await saveToolPage.clickApply();
  await expect(saveToolPage.page.getByText('Errore di validazione', { exact: false })).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Insert invalid data', true);
  }
};

export const verifyErrorMessages = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await expect(saveToolPage.page.getByText('Errore di validazione', { exact: false })).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify error messages', true);
  }
};