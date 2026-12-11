import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition, openDashboardPage, selectMultipleCities, selectInvalidKPI, verifyErrorNoChart } from './UC2.4_TC3.functions.js';

test("UC2.4_TC3 - Selezione di KPI non valido per benchmarking", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC3", "Selezione di KPI non valido per benchmarking");
    await precondition(page, reporter);
    await openDashboardPage(page, reporter);
    await selectMultipleCities(page, reporter);
    await selectInvalidKPI(page, reporter);
    await verifyErrorNoChart(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});