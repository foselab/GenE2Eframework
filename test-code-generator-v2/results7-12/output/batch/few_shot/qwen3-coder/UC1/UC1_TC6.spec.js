import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performSQLInjectionAttempt, checkSecurityError, verifySystemIntegrity } from './UC1_TC6.functions.js';

test("UC1_TC6 - Tentativo di SQL injection nel campo username", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC6", "Tentativo di SQL injection nel campo username");

    await performSQLInjectionAttempt(page, reporter);
    await checkSecurityError(page, reporter);
    await verifySystemIntegrity(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});