import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginPrecondition, openUserMenu, attemptSpecialCharsLanguage, verifyDefaultAfterSpecial } from './UC5_TC5.functions.js';

test("UC5_TC5 - Selezione lingua con caratteri speciali", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC5", "Selezione lingua con caratteri speciali");
    await loginPrecondition(page, reporter);
    await openUserMenu(page, reporter);
    await attemptSpecialCharsLanguage(page, reporter);
    await verifyDefaultAfterSpecial(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});