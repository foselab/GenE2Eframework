import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginPrecondition, openMultipleTabs, logoutFromOneTab } from './UC6_TC3.functions.js';

test("UC6_TC3 - Logout con più sessioni aperte", async ({ page, browserName, context }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC3", "Logout con più sessioni aperte");
    await loginPrecondition(page, reporter);
    const secondPage = await openMultipleTabs(page, context, reporter);
    await logoutFromOneTab(page, secondPage, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});