import { test, expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const insertBoundaryValues = async (page, reporter) => {
  await loginWithValidCredentials(page, null);
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.open();
  await saveToolPage.clickStep2Investments();
  await saveToolPage.clickAddInvestment();
  await saveToolPage.fillInvestmentName('Boundary name');
  await saveToolPage.clickApply();
  await expect(saveToolPage.page.getByText('Operazione eseguita con successo', { exact: false })).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Insert boundary values', true);
  }
};

export const verifySystemBehavior = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await expect(saveToolPage.page.getByText('Operazione eseguita con successo', { exact: false })).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify system behavior', true);
  }
};