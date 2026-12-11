import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openDashboard, verifyDashboardOpened } from '../UC2/UC2_TC1.functions.js';

import { verifyAccessibility } from './UC2.3_TC7.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC2.3_TC7: Visualizzazione tabella dati generali con accessibilità per utenti disabili', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.3_TC7', 'Visualizzazione tabella dati generali con accessibilità per utenti disabili');
  await loginWithValidCredentials(page, null);
  await openDashboard(page, reporter);
  await verifyDashboardOpened(page, reporter);
  await verifyAccessibility(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});