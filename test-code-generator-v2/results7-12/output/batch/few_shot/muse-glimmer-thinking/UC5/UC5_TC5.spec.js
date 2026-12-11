import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessAndClickUser, step2_attemptSpecialCharsLanguage, step3_verifyDefaultOrError } from './UC5_TC5.functions.js';

test("UC5_TC5 - Selezione lingua con caratteri speciali", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC5", "Selezione lingua con caratteri speciali");
    await step1_accessAndClickUser(page, reporter);
    await step2_attemptSpecialCharsLanguage(page, reporter);
    await step3_verifyDefaultOrError(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});