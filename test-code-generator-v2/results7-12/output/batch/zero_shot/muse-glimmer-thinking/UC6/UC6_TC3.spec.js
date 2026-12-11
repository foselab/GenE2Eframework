import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition, step1, step2 } from './UC6_TC3.functions.js';

test('UC6_TC3 - Logout con più sessioni aperte', async ({ page }) => {
  const browserName = 'chromium';
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC6_TC3', 'Logout con più sessioni aperte');
  await precondition(page, reporter);
  await step1(page, reporter);
  await step2(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});