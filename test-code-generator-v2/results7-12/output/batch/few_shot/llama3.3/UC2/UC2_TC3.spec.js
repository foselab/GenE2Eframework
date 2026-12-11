import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndOpenDashboardWithDifferentRoles, verifyDashboardAdaptsToRoles } from './UC2_TC3.functions.js';

test("UC2_TC3 - Apertura della dashboard con diverse autorizzazioni", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2_TC3", "Apertura della dashboard con diverse autorizzazioni");

    await loginAndOpenDashboardWithDifferentRoles(page, reporter);
    await verifyDashboardAdaptsToRoles(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});