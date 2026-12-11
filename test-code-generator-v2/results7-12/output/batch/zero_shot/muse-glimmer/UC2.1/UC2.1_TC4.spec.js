import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { uc2_1_tc4Steps } from './UC2.1_TC4.functions.js';

test('UC2.1_TC4 - Download PDF con ripetizione della richiesta', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.1_TC4', 'Download PDF con ripetizione della richiesta');
  await uc2_1_tc4Steps(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});