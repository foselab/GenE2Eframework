import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndOpenUserMenu, attemptSpecialCharLanguage, verifyLanguageUnchanged } from './UC5_TC5.functions.js';

test("UC5_TC5 - Selezione lingua con caratteri speciali", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC5", "Selezione lingua con caratteri speciali");

    await loginAndOpenUserMenu(page, reporter);
    await attemptSpecialCharLanguage(page, reporter);
    await verifyLanguageUnchanged(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});