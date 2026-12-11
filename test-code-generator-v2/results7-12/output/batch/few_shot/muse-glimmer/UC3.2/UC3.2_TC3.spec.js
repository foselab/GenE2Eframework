import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { ensurePreconditionUC3, accessSearchSection, insertInvalidParams, attemptSearchInvalid } from './UC3.2_TC3.functions.js';

test("UC3.2_TC3 - Ricerca con parametri non validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC3", "Ricerca con parametri non validi");
    await ensurePreconditionUC3(page, reporter);
    await accessSearchSection(page, reporter);
    await insertInvalidParams(page, reporter);
    await attemptSearchInvalid(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});