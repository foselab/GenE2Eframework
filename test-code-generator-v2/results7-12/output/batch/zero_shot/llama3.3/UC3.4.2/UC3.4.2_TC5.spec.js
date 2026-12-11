import { test, expect } from '@playwright/test';

import { verifyClearDeleteMessage, verifyUserFriendlyDeleteMessage } from './UC3.4.2_TC5.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.4.2_TC5: Usabilità: eliminazione di scheda censimento con messaggio di conferma chiaro', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4.2_TC5', 'Usabilità: eliminazione di scheda censimento con messaggio di conferma chiaro');
  await verifyClearDeleteMessage(page, reporter);
  await verifyUserFriendlyDeleteMessage(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});