import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  preconditionUC2,
  step1_accessDashboard,
  step2_verifyTableVisible,
  step3_verifyPaginationAndElements
} from './UC2.3_TC1.functions.js';

test('UC2.3_TC1 - Visualizzazione tabella dati generali con impostazioni predefinite', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.3_TC1', 'Visualizzazione tabella dati generali con impostazioni predefinite');

  await preconditionUC2(page, reporter);
  await step1_accessDashboard(page, reporter);
  await step2_verifyTableVisible(page, reporter);
  await step3_verifyPaginationAndElements(page, reporter);

  reporter.onTestEnd(test, { status: 'passed' });
});