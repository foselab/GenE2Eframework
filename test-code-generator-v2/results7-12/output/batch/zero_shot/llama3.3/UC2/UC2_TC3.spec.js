import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openDashboardWithDifferentAuthorizations, verifyDashboardAdaptsToAuthorizations } from './UC2_TC3.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC2_TC3: Apertura della dashboard con diverse autorizzazioni', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2_TC3', 'Apertura della dashboard con diverse autorizzazioni');
  await loginWithValidCredentials(page, null);
  await openDashboardWithDifferentAuthorizations(page, reporter);
  await verifyDashboardAdaptsToAuthorizations(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});