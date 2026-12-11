import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToInvestmentsSectionTC3, clickAddInvestmentButtonTC3, partiallyFillInvestmentForm, confirmCancellation } from './UC4.2_TC3.functions.js';

test("UC4.2_TC3 - Aggiunta nuovo investimento e annullamento", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC3", "Aggiunta nuovo investimento e annullamento");

    await navigateToInvestmentsSectionTC3(page, reporter);
    await clickAddInvestmentButtonTC3(page, reporter);
    await partiallyFillInvestmentForm(page, reporter);
    await confirmCancellation(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});