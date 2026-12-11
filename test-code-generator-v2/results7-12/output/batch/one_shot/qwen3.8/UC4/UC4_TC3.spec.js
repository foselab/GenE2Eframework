import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndOpenSaveTool, enterInvalidData, verifyErrorMessages } from './UC4_TC3.functions.js';

test("UC4_TC3 - Navigazione nel modulo SAVE con input non validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4_TC3", "Navigazione nel modulo SAVE con input non validi");

    await loginAndOpenSaveTool(page, reporter);
    await enterInvalidData(page, reporter);
    await verifyErrorMessages(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});