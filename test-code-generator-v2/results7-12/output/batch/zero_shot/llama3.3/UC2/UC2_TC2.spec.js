import { test, expect } from '@playwright/test';

import { tryAccessDashboardWithoutAuthorization, verifyAccessDenied } from './UC2_TC2.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC2_TC2: Tentativo di accesso alla dashboard senza autorizzazione', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2_TC2', 'Tentativo di accesso alla dashboard senza autorizzazione');
  await tryAccessDashboardWithoutAuthorization(page, reporter);
  await verifyAccessDenied(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});