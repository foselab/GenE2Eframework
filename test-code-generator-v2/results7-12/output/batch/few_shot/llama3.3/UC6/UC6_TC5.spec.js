import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginWithValidCredentialsFromComputer, tryLogoutFromSmartphone } from './UC6_TC5.functions.js';

test("UC6_TC5 - Edge case: logout da dispositivo diverso", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC5", "Edge case: logout da dispositivo diverso");

    await loginWithValidCredentialsFromComputer(page, reporter);
    await tryLogoutFromSmartphone(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});