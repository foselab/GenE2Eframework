import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { runUC3_1_TC2 } from './UC3.1_TC2.functions.js';

test('UC3.1_TC2 - Visualizzazione schede censimento con nessun dato', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.1_TC2', 'Visualizzazione schede censimento con nessun dato');
  await runUC3_1_TC2(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});