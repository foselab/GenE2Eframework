import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openDashboard, verifyDashboardOpened } from '../UC2/UC2_TC1.functions.js';

import { verifyInvalidInputHandling } from './UC2.3_TC4.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC2.3_TC4: Visualizzazione tabella dati generali con numero di elementi per pagina non valido', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.3_TC4', 'Visualizzazione tabella dati generali con numero di elementi per pagina non valido');
  await loginWithValidCredentials(page, null);
  await openDashboard(page, reporter);
  await verifyDashboardOpened(page, reporter);
  await verifyInvalidInputHandling(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});