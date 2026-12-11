import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndOpenDashboardOnMobileDevices, verifyDashboardWorksOnMobileDevices } from './UC2_TC5.functions.js';

test("UC2_TC5 - Apertura della dashboard su dispositivi mobili", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2_TC5", "Apertura della dashboard su dispositivi mobili");

    await loginAndOpenDashboardOnMobileDevices(page, reporter);
    await verifyDashboardWorksOnMobileDevices(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});