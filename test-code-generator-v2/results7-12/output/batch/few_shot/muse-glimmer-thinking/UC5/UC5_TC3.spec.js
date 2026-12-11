import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessAndClickUser, step2_attemptUnsupportedLanguage, step3_verifyDefaultOrError } from './UC5_TC3.functions.js';

test("UC5_TC3 - Selezione lingua non supportata", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC3", "Selezione lingua non supportata");
    await step1_accessAndClickUser(page, reporter);
    await step2_attemptUnsupportedLanguage(page, reporter);
    await step3_verifyDefaultOrError(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});