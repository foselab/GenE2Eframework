import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { searchWithLongName, verifyResultsLongName, verifyNoTruncation } from './UC3.2.1_TC5.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.2.1_TC5: Ricerca scheda censimento con nome lungo', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.2.1_TC5', 'Ricerca scheda censimento con nome lungo');
  await loginWithValidCredentials(page, null);
  await searchWithLongName(page, reporter);
  await verifyResultsLongName(page, reporter);
  await verifyNoTruncation(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});