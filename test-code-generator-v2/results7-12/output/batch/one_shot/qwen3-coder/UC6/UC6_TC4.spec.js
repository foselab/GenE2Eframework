import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin, clickLoginButton, checkSuccessMessage, leaveSessionInactive, attemptLogoutWithExpiredSession } from './UC6_TC4.functions.js';

test("UC6_TC4 - Boundary test: logout con dati di sessione scaduti", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC4", "Boundary test: logout con dati di sessione scaduti");

    await performValidLogin(page, reporter);
    await clickLoginButton(page, reporter);
    await checkSuccessMessage(page, reporter);
    await leaveSessionInactive(page, reporter);
    await attemptLogoutWithExpiredSession(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});