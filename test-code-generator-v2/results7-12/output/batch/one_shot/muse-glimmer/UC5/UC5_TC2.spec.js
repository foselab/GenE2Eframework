import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginPrecondition, openUserMenu, selectEnglish, verifyEnglishPortal } from './UC5_TC2.functions.js';

test("UC5_TC2 - Selezione lingua inglese", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC2", "Selezione lingua inglese");
    await loginPrecondition(page, reporter);
    await openUserMenu(page, reporter);
    await selectEnglish(page, reporter);
    await verifyEnglishPortal(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});