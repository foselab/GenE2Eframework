import { test, expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const tryAccessSaveModuleWithoutAuthorization = async (page, reporter) => {
  await loginWithValidCredentials(page, null);
  const saveToolPage = new SaveToolPage(page);
  await saveToolPage.gotoPage();
  await expect(saveToolPage.page).toHaveURL(/.*error.*/, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Try access save module without authorization', true);
  }
};

export const verifyErrorMessage = async (page, reporter) => {
  const saveToolPage = new SaveToolPage(page);
  await expect(saveToolPage.page.getByText('Accesso negato', { exact: false })).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify error message', true);
  }
};