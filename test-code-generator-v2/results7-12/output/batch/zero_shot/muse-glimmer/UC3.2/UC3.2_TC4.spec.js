import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { runUC3_2_TC4 } from './UC3.2_TC4.functions.js';

test('UC3.2_TC4 - Ricerca con molti parametri', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.2_TC4', 'Ricerca con molti parametri');
  await runUC3_2_TC4(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});