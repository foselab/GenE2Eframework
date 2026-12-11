import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndOpenMultipleTabs, logoutFromOneTab } from './UC6_TC3.functions.js';

test("UC6_TC3 - Logout con più sessioni aperte", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC3", "Logout con più sessioni aperte");

    const tabs = await loginAndOpenMultipleTabs(page, reporter);
    await logoutFromOneTab(page, tabs, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});