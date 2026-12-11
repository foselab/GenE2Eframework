import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToCensusSheet, enterSearchParametersWithSpecialCharacters, executeSearch } from './UC3.2_TC5.functions.js';

test("UC3.2_TC5 - Ricerca con caratteri speciali", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC5", "Ricerca con caratteri speciali");

    await navigateToCensusSheet(page, reporter);
    await enterSearchParametersWithSpecialCharacters(page, reporter);
    await executeSearch(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});