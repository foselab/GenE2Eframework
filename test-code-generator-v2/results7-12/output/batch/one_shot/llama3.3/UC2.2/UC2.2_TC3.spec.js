import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { insertInvalidParams, tryToSearchWithInvalidParams } from './UC2.2_TC3.functions.js';

test("UC2.2_TC3 - Ricerca con parametri non validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC3", "Ricerca con parametri non validi");

    await insertInvalidParams(page, reporter);
    await tryToSearchWithInvalidParams(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});