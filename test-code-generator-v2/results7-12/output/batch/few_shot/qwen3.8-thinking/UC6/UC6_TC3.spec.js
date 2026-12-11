import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndOpenMultipleTabs, logoutFromOneTab, verifyOtherTabsLoggedOut } from './UC6_TC3.functions.js';

test("UC6_TC3 - Logout con più sessioni aperte", async ({ page, context, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC3", "Logout con più sessioni aperte");

    const secondPage = await loginAndOpenMultipleTabs(page, context, reporter);
    await logoutFromOneTab(page, reporter);
    await verifyOtherTabsLoggedOut(secondPage, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});