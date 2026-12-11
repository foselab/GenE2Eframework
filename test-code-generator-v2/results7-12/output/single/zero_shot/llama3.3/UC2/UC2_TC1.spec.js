import { test, expect } from '@playwright/test';

import { loginAndOpenDashboard } from './UC2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC2_TC1: Apertura della dashboard con utente autorizzato', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase("UC2_TC1", "Apertura della dashboard con utente autorizzato");

  await loginAndOpenDashboard(page, reporter);

  reporter.onTestEnd(test, { status: "passed" });
});