import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndOpenNavbar, selectEnglishLanguage, verifyEnglishLanguage } from './UC5_TC2.functions.js';

test("UC5_TC2 - Selezione lingua inglese", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC2", "Selezione lingua inglese");

    await loginAndOpenNavbar(page, reporter);
    await selectEnglishLanguage(page, reporter);
    await verifyEnglishLanguage(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});