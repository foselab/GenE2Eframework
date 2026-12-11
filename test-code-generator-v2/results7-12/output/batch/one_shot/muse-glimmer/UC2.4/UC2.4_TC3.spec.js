import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition, selectMultipleCities, chooseInvalidKPI, attemptConfirm } from './UC2.4_TC3.functions.js';

test("UC2.4_TC3 - Selezione di KPI non valido per benchmarking", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC3", "Selezione di KPI non valido per benchmarking");
    await precondition(page, reporter);
    await selectMultipleCities(page, reporter);
    await chooseInvalidKPI(page, reporter);
    await attemptConfirm(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});