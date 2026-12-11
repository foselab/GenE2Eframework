import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { runUC3_1_TC3 } from './UC3.1_TC3.functions.js';

test('UC3.1_TC3 - Visualizzazione schede censimento con ordinamento su più colonne', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.1_TC3', 'Visualizzazione schede censimento con ordinamento su più colonne');
  await runUC3_1_TC3(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});