import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { uc2_1_tc5Steps } from './UC2.1_TC5.functions.js';

test('UC2.1_TC5 - Download PDF con verifica del formato del file', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.1_TC5', 'Download PDF con verifica del formato del file');
  await uc2_1_tc5Steps(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});