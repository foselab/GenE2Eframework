import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndOpenUserMenu, attemptUnsupportedLanguage, verifyDefaultLanguage } from './UC5_TC3.functions.js';

test("UC5_TC3 - Selezione lingua non supportata", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC3", "Selezione lingua non supportata");

    await loginAndOpenUserMenu(page, reporter);
    await attemptUnsupportedLanguage(page, reporter);
    await verifyDefaultLanguage(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});