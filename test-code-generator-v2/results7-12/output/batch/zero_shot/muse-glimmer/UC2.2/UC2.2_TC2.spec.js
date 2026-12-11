import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { uc2_2_tc2Steps } from './UC2.2_TC2.functions.js';

test('UC2.2_TC2 - Ricerca senza selezionare il comune', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.2_TC2', 'Ricerca senza selezionare il comune');
  await uc2_2_tc2Steps(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});