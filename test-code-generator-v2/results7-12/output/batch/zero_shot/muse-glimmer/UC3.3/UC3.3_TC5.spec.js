import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { runTest } from './UC3.3_TC5.functions.js';

test('UC3.3_TC5 - Caricamento scheda censimento con nome file troppo lungo', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.3_TC5', 'Caricamento scheda censimento con nome file troppo lungo');
  await runTest(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});