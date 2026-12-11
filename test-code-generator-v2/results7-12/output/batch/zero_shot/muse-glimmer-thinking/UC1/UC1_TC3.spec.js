import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition, step1, step2, step3 } from './UC1_TC3.functions.js';

test('UC1_TC3 - Cambio della prima password di accesso', async ({ page }) => {
  const browserName = 'chromium';
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC1_TC3', 'Cambio della prima password di accesso');
  await precondition(page, reporter);
  await step1(page, reporter);
  await step2(page, reporter);
  await step3(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});