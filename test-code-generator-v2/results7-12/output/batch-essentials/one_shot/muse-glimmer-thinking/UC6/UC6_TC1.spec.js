import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginPrecondition, clickUserAndLogout, verifyLogoutSuccess } from './UC6_TC1.functions.js';

test("UC6_TC1 - Logout utente con successo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC1", "Logout utente con successo");
    await loginPrecondition(page, reporter);
    await clickUserAndLogout(page, reporter);
    await verifyLogoutSuccess(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});