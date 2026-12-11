import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndOpenMenu, selectItalianLanguage, verifyItalianPortal } from './UC5_TC1.functions.js';

test("UC5_TC1 - Selezione lingua italiana", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC1", "Selezione lingua italiana");

    await loginAndOpenMenu(page, reporter);
    await selectItalianLanguage(page, reporter);
    await verifyItalianPortal(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});