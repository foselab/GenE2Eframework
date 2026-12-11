import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessAsUnregistered, step2_tryDirectDashboardAccess } from './UC2_TC2.functions.js';

test('UC2_TC2 - Tentativo di accesso alla dashboard senza autorizzazione', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC2_TC2', 'Tentativo di accesso alla dashboard senza autorizzazione');

  await step1_accessAsUnregistered(page, reporter);
  await step2_tryDirectDashboardAccess(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});