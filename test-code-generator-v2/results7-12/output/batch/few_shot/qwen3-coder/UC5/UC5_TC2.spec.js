import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin, openUserMenu, selectEnglishLanguage, verifyEnglishLanguage } from './UC5_TC2.functions.js';

test("UC5_TC2 - Selezione lingua inglese", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC2", "Selezione lingua inglese");

    await performValidLogin(page, reporter);
    await openUserMenu(page, reporter);
    await selectEnglishLanguage(page, reporter);
    await verifyEnglishLanguage(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});