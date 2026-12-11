import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC4, navigateToInvestments, openAddInvestmentForm, fillValidInvestment, confirmInvestment } from './UC4.2_TC1.functions.js';

test("UC4.2_TC1 - Aggiunta nuovo investimento con dati validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC1", "Aggiunta nuovo investimento con dati validi");
    await preconditionUC4(page, reporter);
    await navigateToInvestments(page, reporter);
    await openAddInvestmentForm(page, reporter);
    await fillValidInvestment(page, reporter);
    await confirmInvestment(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});