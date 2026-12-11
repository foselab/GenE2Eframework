import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToInvestmentsSection, clickAddInvestmentButton, leaveSomeFieldsEmpty, tryToConfirmInvestment } from './UC4.2_TC2.functions.js';

test("UC4.2_TC2 - Aggiunta nuovo investimento con dati mancanti", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC2", "Aggiunta nuovo investimento con dati mancanti");

    await navigateToInvestmentsSection(page, reporter);
    await clickAddInvestmentButton(page, reporter);
    await leaveSomeFieldsEmpty(page, reporter);
    await tryToConfirmInvestment(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});