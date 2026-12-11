import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginFromFirstDevice, loginFromSecondDeviceAndLogout } from './UC6_TC5.functions.js';

test("UC6_TC5 - Edge case: logout da dispositivo diverso", async ({ page, browser, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC5", "Edge case: logout da dispositivo diverso");

    await loginFromFirstDevice(page, reporter);
    await loginFromSecondDeviceAndLogout(browser, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});