import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { enterSQLInjectionAttempt, clickLoginAndExpectGenericError, verifySystemIntegrity } from './UC1_TC6.functions.js';

test("UC1_TC6 - Tentativo di SQL injection nel campo username", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC6", "Tentativo di SQL injection nel campo username");

    await enterSQLInjectionAttempt(page, reporter);
    await clickLoginAndExpectGenericError(page, reporter);
    await verifySystemIntegrity(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});