import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openMultipleTabs, logoutFromOneTab, verifyOtherTabsRequireLogin } from './UC6_TC3.functions.js';

test("UC6_TC3 - Logout con più sessioni aperte", async ({ page, context, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC3", "Logout con più sessioni aperte");

    await openMultipleTabs(page, context, reporter);
    await logoutFromOneTab(page, context, reporter);
    await verifyOtherTabsRequireLogin(page, context, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});