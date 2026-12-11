import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition_login, step1_fillBoundaryValues, step2_verifyBoundaryBehavior } from './UC4_TC5.functions.js';

test('UC4_TC5 - Test di boundary nel modulo SAVE', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC4_TC5', 'Test di boundary nel modulo SAVE');

  await precondition_login(page, reporter);
  await step1_fillBoundaryValues(page, reporter);
  await step2_verifyBoundaryBehavior(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});