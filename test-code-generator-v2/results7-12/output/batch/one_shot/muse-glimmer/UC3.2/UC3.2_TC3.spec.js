import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { setupPrecondition, accessSearchSection, insertInvalidParams, attemptSearch } from './UC3.2_TC3.functions.js';

test("UC3.2_TC3 - Ricerca con parametri non validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC3", "Ricerca con parametri non validi");
    await setupPrecondition(page, reporter);
    await accessSearchSection(page, reporter);
    await insertInvalidParams(page, reporter);
    await attemptSearch(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});