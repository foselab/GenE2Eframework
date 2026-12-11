import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openDashboardPage, selectMultipleComuniAndSearch, checkResults } from './UC2.2_TC4.functions.js';

test("UC2.2_TC4 - Ricerca con selezione multipla di comuni", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC4", "Ricerca con selezione multipla di comuni");

    await openDashboardPage(page, reporter);
    await selectMultipleComuniAndSearch(page, reporter);
    await checkResults(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});