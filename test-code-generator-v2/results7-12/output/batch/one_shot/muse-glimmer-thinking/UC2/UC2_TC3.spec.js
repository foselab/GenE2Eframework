import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performPrecondition, accessWithDifferentProfiles, verifyRoleSpecificFunctions } from './UC2_TC3.functions.js';

test("UC2_TC3 - Apertura della dashboard con diverse autorizzazioni", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2_TC3", "Apertura della dashboard con diverse autorizzazioni");
    await performPrecondition(page, reporter);
    await accessWithDifferentProfiles(page, reporter);
    await verifyRoleSpecificFunctions(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});