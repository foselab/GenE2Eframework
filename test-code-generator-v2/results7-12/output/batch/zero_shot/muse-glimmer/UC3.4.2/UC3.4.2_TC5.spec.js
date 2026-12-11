import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { runTest } from './UC3.4.2_TC5.functions.js';

test('UC3.4.2_TC5 - Usabilità: eliminazione di scheda censimento con messaggio di conferma chiaro', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4.2_TC5', 'Usabilità: eliminazione di scheda censimento con messaggio di conferma chiaro');
  await runTest(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});