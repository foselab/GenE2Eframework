import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndOpenSaveTool, enterBoundaryValues, verifyBoundaryBehavior } from './UC4_TC5.functions.js';

test("UC4_TC5 - Test di boundary nel modulo SAVE", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4_TC5", "Test di boundary nel modulo SAVE");

    await loginAndOpenSaveTool(page, reporter);
    await enterBoundaryValues(page, reporter);
    await verifyBoundaryBehavior(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});