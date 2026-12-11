import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginPrecondition, simulateSessionExpiry, attemptLogoutExpired } from './UC6_TC4.functions.js';

test("UC6_TC4 - Boundary test: logout con dati di sessione scaduti", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC4", "Boundary test: logout con dati di sessione scaduti");
    await loginPrecondition(page, reporter);
    await simulateSessionExpiry(page, reporter);
    await attemptLogoutExpired(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});