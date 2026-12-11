import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginWithProfile, verifyRoleBasedFeatures } from './UC2_TC3.functions.js';

test("UC2_TC3 - Apertura della dashboard con diverse autorizzazioni", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2_TC3", "Apertura della dashboard con diverse autorizzazioni");

    await loginWithProfile(page, reporter);
    await verifyRoleBasedFeatures(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});