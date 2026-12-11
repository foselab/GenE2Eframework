import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin, clickLoginButton, checkSuccessMessage, loginFromDifferentDevice, logoutFromDifferentDevice } from './UC6_TC5.functions.js';

test("UC6_TC5 - Edge case: logout da dispositivo diverso", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC5", "Edge case: logout da dispositivo diverso");

    await performValidLogin(page, reporter);
    await clickLoginButton(page, reporter);
    await checkSuccessMessage(page, reporter);
    await loginFromDifferentDevice(page, reporter);
    await logoutFromDifferentDevice(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});