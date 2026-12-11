import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { accessSystemAsRegisteredUser, clickUserAndLogout, confirmLogoutIntention } from './UC6_TC1.functions.js';

test("UC6_TC1 - Logout utente con successo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC1", "Logout utente con successo");

    await accessSystemAsRegisteredUser(page, reporter);
    await clickUserAndLogout(page, reporter);
    await confirmLogoutIntention(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});