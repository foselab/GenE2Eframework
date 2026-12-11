import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessAndClickUser, step2_selectEnglish, step3_verifyEnglish } from './UC5_TC2.functions.js';

test("UC5_TC2 - Selezione lingua inglese", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC2", "Selezione lingua inglese");
    await step1_accessAndClickUser(page, reporter);
    await step2_selectEnglish(page, reporter);
    await step3_verifyEnglish(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});