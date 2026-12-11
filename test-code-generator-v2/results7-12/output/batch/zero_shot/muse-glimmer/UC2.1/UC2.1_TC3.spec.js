import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { uc2_1_tc3Steps } from './UC2.1_TC3.functions.js';

test('UC2.1_TC3 - Download PDF senza conferma', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.1_TC3', 'Download PDF senza conferma');
  await uc2_1_tc3Steps(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});