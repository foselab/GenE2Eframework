import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { accessCensusSheetSectionWithLoginTC5, insertSearchParametersWithSpecialCharacters, executeSearchWithSpecialCharacters } from './UC3.2_TC5.functions.js';

test("UC3.2_TC5 - Ricerca con caratteri speciali", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC5", "Ricerca con caratteri speciali");

    await accessCensusSheetSectionWithLoginTC5(page, reporter);
    await insertSearchParametersWithSpecialCharacters(page, reporter);
    await executeSearchWithSpecialCharacters(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});