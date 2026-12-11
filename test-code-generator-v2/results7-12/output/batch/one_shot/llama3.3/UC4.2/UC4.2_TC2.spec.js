import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToInvestmentsSectionTC2, clickAddInvestmentButtonTC2, leaveRequiredFieldsEmpty, tryToConfirmInvestmentAdditionTC2 } from './UC4.2_TC2.functions.js';

test("UC4.2_TC2 - Aggiunta nuovo investimento con dati mancanti", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC2", "Aggiunta nuovo investimento con dati mancanti");

    await navigateToInvestmentsSectionTC2(page, reporter);
    await clickAddInvestmentButtonTC2(page, reporter);
    await leaveRequiredFieldsEmpty(page, reporter);
    await tryToConfirmInvestmentAdditionTC2(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});