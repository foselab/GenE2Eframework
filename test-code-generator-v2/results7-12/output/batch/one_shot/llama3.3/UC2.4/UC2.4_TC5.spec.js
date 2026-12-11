import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { searchCities, selectKPIWithSearch, confirmRequestWithSearch } from './UC2.4_TC5.functions.js';

test("UC2.4_TC5 - Usabilità: selezione dei comuni e KPI tramite ricerca", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC5", "Usabilità: selezione dei comuni e KPI tramite ricerca");

    await searchCities(page, reporter);
    await selectKPIWithSearch(page, reporter);
    await confirmRequestWithSearch(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});