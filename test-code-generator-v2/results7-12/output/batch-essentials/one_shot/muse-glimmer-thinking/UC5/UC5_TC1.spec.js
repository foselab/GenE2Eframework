import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessAndOpenMenu, step2_selectItalianLanguage, step3_verifyItalianPortal } from './UC5_TC1.functions.js';

test("UC5_TC1 - Selezione lingua italiana", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC1", "Selezione lingua italiana");
    await step1_accessAndOpenMenu(page, reporter);
    await step2_selectItalianLanguage(page, reporter);
    await step3_verifyItalianPortal(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});