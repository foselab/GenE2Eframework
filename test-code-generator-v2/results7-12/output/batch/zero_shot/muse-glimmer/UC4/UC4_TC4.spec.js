import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { runTest } from './UC4_TC4.functions.js';

test('UC4_TC4 - Test di usabilità del modulo SAVE', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC4_TC4', 'Test di usabilità del modulo SAVE');
  await runTest(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});