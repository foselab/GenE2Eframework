import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginPrecondition, accessViaMobile, verifyMobileNavigation } from './UC2_TC5.functions.js';

test("UC2_TC5 - Apertura della dashboard su dispositivi mobili", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2_TC5", "Apertura della dashboard su dispositivi mobili");
    await loginPrecondition(page, reporter);
    await accessViaMobile(page, reporter);
    await verifyMobileNavigation(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});