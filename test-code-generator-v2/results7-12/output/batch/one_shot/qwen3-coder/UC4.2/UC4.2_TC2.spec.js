import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToInvestmentsSection, clickAddInvestment, leaveFieldsEmpty, attemptToAddInvestment } from './UC4.2_TC2.functions.js';

test("UC4.2_TC2 - Aggiunta nuovo investimento con dati mancanti", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC2", "Aggiunta nuovo investimento con dati mancanti");

    await navigateToInvestmentsSection(page, reporter);
    await clickAddInvestment(page, reporter);
    await leaveFieldsEmpty(page, reporter);
    await attemptToAddInvestment(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});