import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openMultipleSessions, logoutFromOneSession, verifyOtherSessionsInvalidated } from './UC6_TC3.functions.js';

test("UC6_TC3 - Logout con più sessioni aperte", async ({ page, context, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC3", "Logout con più sessioni aperte");

    await openMultipleSessions(page, context, reporter);
    await logoutFromOneSession(page, context, reporter);
    await verifyOtherSessionsInvalidated(page, context, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});