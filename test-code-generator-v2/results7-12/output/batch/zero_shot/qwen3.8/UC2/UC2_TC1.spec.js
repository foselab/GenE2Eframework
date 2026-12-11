import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openDashboardAsAuthorizedUser } from './UC2_TC1.functions.js';

test.describe('UC2_TC1: Apertura della dashboard con utente autorizzato', () => {
  test('Apertura della dashboard con utente autorizzato', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2_TC1", "Apertura della dashboard con utente autorizzato");

    await openDashboardAsAuthorizedUser(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});