import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC2, selectMultipleCities, chooseValidKPI, confirmAndVerifyChart } from './UC2.4_TC1.functions.js';

test("UC2.4_TC1 - Selezione di comuni e KPI validi per benchmarking", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC1", "Selezione di comuni e KPI validi per benchmarking");

    await preconditionUC2(page, reporter);
    await selectMultipleCities(page, reporter);
    await chooseValidKPI(page, reporter);
    await confirmAndVerifyChart(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});