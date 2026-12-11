import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndModifyUrl, verifyCensusSheetPageWithModifiedUrl } from './UC3_TC3.functions.js';

test("UC3_TC3 - Selezione della sezione tramite menù laterale con caratteri speciali nel percorso", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3_TC3", "Selezione della sezione tramite menù laterale con caratteri speciali nel percorso");

    await loginAndModifyUrl(page, reporter);
    await verifyCensusSheetPageWithModifiedUrl(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});