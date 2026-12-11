import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { runUC3_2_1_TC5 } from './UC3.2.1_TC5.functions.js';

test('UC3.2.1_TC5 - Ricerca scheda censimento con nome lungo', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.2.1_TC5', 'Ricerca scheda censimento con nome lungo');
  await runUC3_2_1_TC5(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});