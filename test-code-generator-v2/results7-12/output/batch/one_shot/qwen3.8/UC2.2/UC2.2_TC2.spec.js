import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { leaveComuneEmpty, attemptConfirmSearch } from './UC2.2_TC2.functions.js';

import { loginAsRegisteredUser, openDashboard } from '../UC2/UC2_TC1.functions.js';

test("UC2.2_TC2 - Ricerca senza selezionare il comune", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC2", "Ricerca senza selezionare il comune");

    await loginAsRegisteredUser(page, null);
    await openDashboard(page, null);
    await leaveComuneEmpty(page, reporter);
    await attemptConfirmSearch(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});