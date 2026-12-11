import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetPage } from '../UC3/UC3_TC1.functions.js';

import { searchWithoutParameters, verifyError } from './UC3.2_TC2.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.2_TC2: Ricerca senza parametri', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.2_TC2', 'Ricerca senza parametri');
  await loginWithValidCredentials(page, null);
  await openCensusSheetPage(page, reporter);
  await searchWithoutParameters(page, reporter);
  await verifyError(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});