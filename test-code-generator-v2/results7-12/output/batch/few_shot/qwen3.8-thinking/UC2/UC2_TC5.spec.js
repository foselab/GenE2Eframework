import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginOnMobile, verifyMobileAccessibility } from './UC2_TC5.functions.js';

test("UC2_TC5 - Apertura della dashboard su dispositivi mobili", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2_TC5", "Apertura della dashboard su dispositivi mobili");

    await loginOnMobile(page, reporter);
    await verifyMobileAccessibility(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});