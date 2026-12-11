import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { uc2_1_tc1Steps } from './UC2.1_TC1.functions.js';

test('UC2.1_TC1 - Download PDF con successo', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.1_TC1', 'Download PDF con successo');
  await uc2_1_tc1Steps(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});