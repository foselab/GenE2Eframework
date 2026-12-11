import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { logoutWithMultipleSessions } from './UC6_TC3.functions.js';

test.describe('UC6_TC3: Logout con più sessioni aperte', () => {
  test('Logout con più sessioni aperte', async ({ page, context, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC3", "Logout con più sessioni aperte");

    await logoutWithMultipleSessions(page, context, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});