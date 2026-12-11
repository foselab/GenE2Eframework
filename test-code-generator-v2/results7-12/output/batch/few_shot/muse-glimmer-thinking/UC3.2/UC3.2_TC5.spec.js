import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC3, accessSearchSection, insertSpecialChars, executeSearch } from './UC3.2_TC5.functions.js';

test("UC3.2_TC5 - Ricerca con caratteri speciali", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC5", "Ricerca con caratteri speciali");
    await preconditionUC3(page, reporter);
    await accessSearchSection(page, reporter);
    await insertSpecialChars(page, reporter);
    await executeSearch(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});