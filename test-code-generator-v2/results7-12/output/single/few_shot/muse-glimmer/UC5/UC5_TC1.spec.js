import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performPrecondition, openUserMenu, selectItalianLanguage, verifyItalianPortal } from './UC5_TC1.functions.js';

test("UC5_TC1 - Selezione lingua italiana", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC1", "Selezione lingua italiana");

    await performPrecondition(page, reporter);
    await openUserMenu(page, reporter);
    await selectItalianLanguage(page, reporter);
    await verifyItalianPortal(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});