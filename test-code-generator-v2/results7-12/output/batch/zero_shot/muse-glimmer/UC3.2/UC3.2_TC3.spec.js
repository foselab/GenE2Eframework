import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { runUC3_2_TC3 } from './UC3.2_TC3.functions.js';

test('UC3.2_TC3 - Ricerca con parametri non validi', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.2_TC3', 'Ricerca con parametri non validi');
  await runUC3_2_TC3(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});