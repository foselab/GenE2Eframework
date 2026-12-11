import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition, step1, step2, step3 } from './UC2.1_TC2.functions.js';

test('UC2.1_TC2 - Download PDF con errore di conferma', async ({ page }) => {
  const browserName = 'chromium';
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.1_TC2', 'Download PDF con errore di conferma');
  await precondition(page, reporter);
  await step1(page, reporter);
  await step2(page, reporter);
  await step3(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});