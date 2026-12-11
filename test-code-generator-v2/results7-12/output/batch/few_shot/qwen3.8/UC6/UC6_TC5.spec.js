import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginFromFirstDevice, loginFromSecondDeviceAndLogout, verifyLogoutSuccess } from './UC6_TC5.functions.js';

test("UC6_TC5 - Edge case: logout da dispositivo diverso", async ({ page, context, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC5", "Edge case: logout da dispositivo diverso");

    await loginFromFirstDevice(page, reporter);
    await loginFromSecondDeviceAndLogout(page, context, reporter);
    await verifyLogoutSuccess(page, context, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});