import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { accessCensusSheetSectionWithLoginTC2, leaveSearchBarEmpty, tryToExecuteSearch } from './UC3.2_TC2.functions.js';

test("UC3.2_TC2 - Ricerca senza parametri", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC2", "Ricerca senza parametri");

    await accessCensusSheetSectionWithLoginTC2(page, reporter);
    await leaveSearchBarEmpty(page, reporter);
    await tryToExecuteSearch(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});