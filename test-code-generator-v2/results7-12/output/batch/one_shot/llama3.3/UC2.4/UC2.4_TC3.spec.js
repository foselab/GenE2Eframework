import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { selectCitiesWithInvalidKPI, selectInvalidKPI, tryToConfirmRequestWithInvalidKPI } from './UC2.4_TC3.functions.js';

test("UC2.4_TC3 - Selezione di KPI non valido per benchmarking", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC3", "Selezione di KPI non valido per benchmarking");

    await selectCitiesWithInvalidKPI(page, reporter);
    await selectInvalidKPI(page, reporter);
    await tryToConfirmRequestWithInvalidKPI(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});