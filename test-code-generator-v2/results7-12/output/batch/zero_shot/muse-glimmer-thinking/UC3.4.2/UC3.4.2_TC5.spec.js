import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition, step1, step2 } from './UC3.4.2_TC5.functions.js';

test('UC3.4.2_TC5 - Usabilità: eliminazione di scheda censimento con messaggio di conferma chiaro', async ({ page }) => {
  const browserName = 'chromium';
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4.2_TC5', 'Usabilità: eliminazione di scheda censimento con messaggio di conferma chiaro');
  await precondition(page, reporter);
  await step1(page, reporter);
  await step2(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});