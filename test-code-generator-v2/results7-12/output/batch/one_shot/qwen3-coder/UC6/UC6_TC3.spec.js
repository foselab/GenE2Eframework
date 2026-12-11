import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin, clickLoginButton, checkSuccessMessage, openMultipleTabs, logoutFromOneTab } from './UC6_TC3.functions.js';

test("UC6_TC3 - Logout con più sessioni aperte", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC3", "Logout con più sessioni aperte");

    await performValidLogin(page, reporter);
    await clickLoginButton(page, reporter);
    await checkSuccessMessage(page, reporter);
    await openMultipleTabs(page, reporter);
    await logoutFromOneTab(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});