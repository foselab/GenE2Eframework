import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { attemptDashboardAccessWithoutAuthorization } from './UC2_TC2.functions.js';

test.describe('UC2_TC2: Tentativo di accesso alla dashboard senza autorizzazione', () => {
  test('Tentativo di accesso alla dashboard senza autorizzazione', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2_TC2", "Tentativo di accesso alla dashboard senza autorizzazione");

    await attemptDashboardAccessWithoutAuthorization(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});