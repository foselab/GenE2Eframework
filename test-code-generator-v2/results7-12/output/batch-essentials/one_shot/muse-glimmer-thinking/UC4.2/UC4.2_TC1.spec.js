import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC4, navigateToInvestments, clickAddInvestment, fillValidInvestmentForm, confirmAddition } from './UC4.2_TC1.functions.js';

test("UC4.2_TC1 - Aggiunta nuovo investimento con dati validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC1", "Aggiunta nuovo investimento con dati validi");
    await preconditionUC4(page, reporter);
    await navigateToInvestments(page, reporter);
    await clickAddInvestment(page, reporter);
    await fillValidInvestmentForm(page, reporter);
    await confirmAddition(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});