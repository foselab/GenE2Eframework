import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { searchForCities, selectKPI, confirmRequest } from './UC2.4_TC5.functions.js';

test("UC2.4_TC5 - Usabilità: selezione dei comuni e KPI tramite ricerca", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC5", "Usabilità: selezione dei comuni e KPI tramite ricerca");

    await searchForCities(page, reporter);
    await selectKPI(page, reporter);
    await confirmRequest(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});