import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginWithValidCredentials, openSaveToolPage, verifySaveToolPageElements } from './UC4_TC1.functions.js';

test("UC4_TC1 - Apertura modulo SAVE con successo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4_TC1", "Apertura modulo SAVE con successo");

    await loginWithValidCredentials(page, reporter);
    await openSaveToolPage(page, reporter);
    await verifySaveToolPageElements(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});