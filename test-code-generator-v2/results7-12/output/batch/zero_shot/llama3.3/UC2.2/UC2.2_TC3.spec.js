import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openDashboard } from '../UC2/UC2_TC1.functions.js';

import { insertInvalidSearchParameters, tryToConfirmSearch, verifyError } from './UC2.2_TC3.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC2.2_TC3: Ricerca con parametri non validi', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.2_TC3', 'Ricerca con parametri non validi');
  await loginWithValidCredentials(page, null);
  await openDashboard(page, null);
  await insertInvalidSearchParameters(page, reporter);
  await tryToConfirmSearch(page, reporter);
  await verifyError(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});