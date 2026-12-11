import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessAndOpenMenu, step2_selectEnglishLanguage, step3_verifyEnglishPortal } from './UC5_TC2.functions.js';

test("UC5_TC2 - Selezione lingua inglese", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC2", "Selezione lingua inglese");
    await step1_accessAndOpenMenu(page, reporter);
    await step2_selectEnglishLanguage(page, reporter);
    await step3_verifyEnglishPortal(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});