import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performCommonOperations, evaluateInterfaceUsability } from './UC4_TC4.functions.js';

test("UC4_TC4 - Test di usabilità del modulo SAVE", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4_TC4", "Test di usabilità del modulo SAVE");

    await performCommonOperations(page, reporter);
    await evaluateInterfaceUsability(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});