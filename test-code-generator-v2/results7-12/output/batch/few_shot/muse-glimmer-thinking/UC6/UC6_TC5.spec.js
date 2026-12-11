import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginPrecondition, accessFromDevice, logoutFromAnotherDevice } from './UC6_TC5.functions.js';

test("UC6_TC5 - Edge case: logout da dispositivo diverso", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC5", "Edge case: logout da dispositivo diverso");
    await loginPrecondition(page, reporter);
    await accessFromDevice(page, reporter);
    await logoutFromAnotherDevice(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});