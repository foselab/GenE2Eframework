import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openDashboard, verifyDashboardOpened } from '../UC2/UC2_TC1.functions.js';

import { verifyErrorHandling } from './UC2.3_TC3.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC2.3_TC3: Visualizzazione tabella dati generali con selezione di comune non disponibile', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.3_TC3', 'Visualizzazione tabella dati generali con selezione di comune non disponibile');
  await loginWithValidCredentials(page, null);
  await openDashboard(page, reporter);
  await verifyDashboardOpened(page, reporter);
  await verifyErrorHandling(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});