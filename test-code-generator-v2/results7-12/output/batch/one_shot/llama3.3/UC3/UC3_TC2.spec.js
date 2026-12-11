import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { tryAccessCensusSheetWithoutLogin, tryLoginWithInvalidCredentials } from './UC3_TC2.functions.js';

test("UC3_TC2 - Tentativo di accesso senza autenticazione", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3_TC2", "Tentativo di accesso senza autenticazione");

    await tryAccessCensusSheetWithoutLogin(page, reporter);
    await tryLoginWithInvalidCredentials(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});