import { test, expect } from '@playwright/test';

import { tryToDeleteNonExistingCensusSheet, verifyErrorMessage } from './UC3.4.2_TC3.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.4.2_TC3: Elimina scheda censimento non esistente', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4.2_TC3', 'Elimina scheda censimento non esistente');
  await tryToDeleteNonExistingCensusSheet(page, reporter);
  await verifyErrorMessage(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});