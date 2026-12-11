import { test, expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const openSaveModule = async (page, reporter) => {
  await loginWithValidCredentials(page, null);
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.open();
  // modified here
  await saveToolPage.clickStep2Investments();
  if (reporter) {
    reporter.addStep('Open save module', true);
  }
};

export const verifySaveModuleElements = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
  await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify save module elements', true);
  }
};