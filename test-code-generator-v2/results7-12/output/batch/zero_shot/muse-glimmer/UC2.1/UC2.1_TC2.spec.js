import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { uc2_1_tc2Steps } from './UC2.1_TC2.functions.js';

test('UC2.1_TC2 - Download PDF con errore di conferma', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.1_TC2', 'Download PDF con errore di conferma');
  await uc2_1_tc2Steps(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});