import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition, step1, step2 } from './UC3.1_TC4.functions.js';

test('UC3.1_TC4 - Visualizzazione schede censimento con paginazione', async ({ page }) => {
  const browserName = 'chromium';
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.1_TC4', 'Visualizzazione schede censimento con paginazione');
  await precondition(page, reporter);
  await step1(page, reporter);
  await step2(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});