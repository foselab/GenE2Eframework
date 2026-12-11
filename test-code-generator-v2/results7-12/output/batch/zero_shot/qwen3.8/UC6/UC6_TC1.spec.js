import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogout } from './UC6_TC1.functions.js';

test.describe('UC6_TC1: Logout utente con successo', () => {
  test('Logout utente con successo', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC1", "Logout utente con successo");

    await performLogout(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});