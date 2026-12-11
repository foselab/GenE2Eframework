import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition_login, step1_performOperations, step2_verifyAccessibility } from './UC4_TC4.functions.js';

test('UC4_TC4 - Test di usabilità del modulo SAVE', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC4_TC4', 'Test di usabilità del modulo SAVE');

  await precondition_login(page, reporter);
  await step1_performOperations(page, reporter);
  await step2_verifyAccessibility(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});