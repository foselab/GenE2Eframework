import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performSQLInjection, clickLoginButton, checkSecurityMessage } from './UC1_TC6.functions.js';

test("UC1_TC6 - Tentativo di SQL injection nel campo username", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC6", "Tentativo di SQL injection nel campo username");

    await performSQLInjection(page, reporter);
    await clickLoginButton(page, reporter);
    await checkSecurityMessage(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});