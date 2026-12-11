import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performPreconditionUC2, insertInvalidParameters, attemptConfirmSearchInvalid } from './UC2.2_TC3.functions.js';

test("UC2.2_TC3 - Ricerca con parametri non validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC3", "Ricerca con parametri non validi");
    await performPreconditionUC2(page, reporter);
    await insertInvalidParameters(page, reporter);
    await attemptConfirmSearchInvalid(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});