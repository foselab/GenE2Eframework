import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToInvestmentsSection, clickAddInvestmentButton, fillInvestmentFormWithBoundaryData, confirmInvestment } from './UC4.2_TC5.functions.js';

test("UC4.2_TC5 - Boundary test: aggiunta di un investimento con dati al limite dei campi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC5", "Boundary test: aggiunta di un investimento con dati al limite dei campi");

    await navigateToInvestmentsSection(page, reporter);
    await clickAddInvestmentButton(page, reporter);
    await fillInvestmentFormWithBoundaryData(page, reporter);
    await confirmInvestment(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});