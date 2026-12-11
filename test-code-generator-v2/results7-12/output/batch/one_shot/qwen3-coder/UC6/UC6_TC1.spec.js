import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin, clickLoginButton, checkSuccessMessage, logoutUser, confirmLogout } from './UC6_TC1.functions.js';

test("UC6_TC1 - Logout utente con successo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC1", "Logout utente con successo");

    await performValidLogin(page, reporter);
    await clickLoginButton(page, reporter);
    await checkSuccessMessage(page, reporter);
    await logoutUser(page, reporter);
    await confirmLogout(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});