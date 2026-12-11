import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openDashboard, verifyDashboardOpened } from '../UC2/UC2_TC1.functions.js';

import { verifyTableContent, verifyPagination, verifyElementsPerPage } from './UC2.3_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC2.3_TC1: Visualizzazione tabella dati generali con impostazioni predefinite', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.3_TC1', 'Visualizzazione tabella dati generali con impostazioni predefinite');
  await loginWithValidCredentials(page, null);
  await openDashboard(page, reporter);
  await verifyDashboardOpened(page, reporter);
  await verifyTableContent(page, reporter);
  await verifyPagination(page, reporter);
  await verifyElementsPerPage(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});