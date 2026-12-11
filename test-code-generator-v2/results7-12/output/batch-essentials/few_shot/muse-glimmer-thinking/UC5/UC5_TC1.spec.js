import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessAndClickUser, step2_selectItalian, step3_verifyItalian } from './UC5_TC1.functions.js';

test("UC5_TC1 - Selezione lingua italiana", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC1", "Selezione lingua italiana");
    await step1_accessAndClickUser(page, reporter);
    await step2_selectItalian(page, reporter);
    await step3_verifyItalian(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});