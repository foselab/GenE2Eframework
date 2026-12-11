import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { searchWithSpecialCharacters, verifyResults, verifyAccuracy } from './UC3.2.1_TC4.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.2.1_TC4: Ricerca scheda censimento con caratteri speciali nel nome', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.2.1_TC4', 'Ricerca scheda censimento con caratteri speciali nel nome');
  await loginWithValidCredentials(page, null);
  await searchWithSpecialCharacters(page, reporter);
  await verifyResults(page, reporter);
  await verifyAccuracy(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});