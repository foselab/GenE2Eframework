import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { accessSearchSection, enterSpecialCharacters, executeSearchAndVerifyResults } from './UC3.2_TC5.functions.js';

test("UC3.2_TC5 - Ricerca con caratteri speciali", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC5", "Ricerca con caratteri speciali");

    await accessSearchSection(page, reporter);
    await enterSpecialCharacters(page, reporter);
    await executeSearchAndVerifyResults(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});