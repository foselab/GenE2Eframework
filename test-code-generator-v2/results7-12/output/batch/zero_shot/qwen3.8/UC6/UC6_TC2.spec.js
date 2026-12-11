import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { attemptLogoutWithoutAuth } from './UC6_TC2.functions.js';

test.describe('UC6_TC2: Tentativo di logout senza essere autenticato', () => {
  test('Tentativo di logout senza essere autenticato', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC2", "Tentativo di logout senza essere autenticato");

    await attemptLogoutWithoutAuth(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});