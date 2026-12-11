import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition, step1, step2 } from './UC4_TC3.functions.js';

test('UC4_TC3 - Navigazione nel modulo SAVE con input non validi', async ({ page }) => {
  const browserName = 'chromium';
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC4_TC3', 'Navigazione nel modulo SAVE con input non validi');
  await precondition(page, reporter);
  await step1(page, reporter);
  await step2(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});