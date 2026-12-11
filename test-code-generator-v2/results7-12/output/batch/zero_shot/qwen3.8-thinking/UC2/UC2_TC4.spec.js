import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_loginAndOpenDashboard, step2_verifyNoDisplayIssues } from './UC2_TC4.functions.js';

test('UC2_TC4 - Verifica della compatibilità con diversi browser', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC2_TC4', 'Verifica della compatibilità con diversi browser');

  await step1_loginAndOpenDashboard(page, reporter);
  await step2_verifyNoDisplayIssues(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});