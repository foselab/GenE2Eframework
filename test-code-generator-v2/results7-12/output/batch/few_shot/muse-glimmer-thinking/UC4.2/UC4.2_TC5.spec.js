import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC4, navigateToInvestments, openAddInvestmentForm, insertBoundaryData, confirmBoundary } from './UC4.2_TC5.functions.js';

test("UC4.2_TC5 - Boundary test: aggiunta di un investimento con dati al limite dei campi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC5", "Boundary test: aggiunta di un investimento con dati al limite dei campi");
    await preconditionUC4(page, reporter);
    await navigateToInvestments(page, reporter);
    await openAddInvestmentForm(page, reporter);
    await insertBoundaryData(page, reporter);
    await confirmBoundary(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});