import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openDashboardOnDifferentBrowsers, verifyDashboardWorksOnDifferentBrowsers } from './UC2_TC4.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC2_TC4: Verifica della compatibilità con diversi browser', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2_TC4', 'Verifica della compatibilità con diversi browser');
  await loginWithValidCredentials(page, null);
  await openDashboardOnDifferentBrowsers(page, reporter);
  await verifyDashboardWorksOnDifferentBrowsers(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});