import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToInvestments, openInvestmentForm, enterBoundaryData, confirmBoundaryData } from './UC4.2_TC5.functions.js';

test("UC4.2_TC5 - Boundary test: aggiunta di un investimento con dati al limite dei campi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC5", "Boundary test: aggiunta di un investimento con dati al limite dei campi");

    await navigateToInvestments(page, reporter);
    await openInvestmentForm(page, reporter);
    await enterBoundaryData(page, reporter);
    await confirmBoundaryData(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});