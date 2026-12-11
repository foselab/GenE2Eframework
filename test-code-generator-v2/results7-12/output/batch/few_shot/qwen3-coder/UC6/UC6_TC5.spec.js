import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginFromDevice, logoutFromDifferentDevice } from './UC6_TC5.functions.js';

test("UC6_TC5 - Edge case: logout da dispositivo diverso", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC5", "Edge case: logout da dispositivo diverso");

    await loginFromDevice(page, reporter);
    await logoutFromDifferentDevice(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});