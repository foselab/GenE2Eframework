import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginPrecondition, openUserMenuAndLogout, confirmLogoutSuccess } from './UC6_TC1.functions.js';

test("UC6_TC1 - Logout utente con successo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC1", "Logout utente con successo");
    await loginPrecondition(page, reporter);
    await openUserMenuAndLogout(page, reporter);
    await confirmLogoutSuccess(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});