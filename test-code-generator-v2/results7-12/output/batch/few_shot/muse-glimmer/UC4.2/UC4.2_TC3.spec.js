import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC4, navigateToInvestments, openAddInvestmentForm, partialFillAndCancel, confirmCancellation } from './UC4.2_TC3.functions.js';

test("UC4.2_TC3 - Aggiunta nuovo investimento e annullamento", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC3", "Aggiunta nuovo investimento e annullamento");
    await preconditionUC4(page, reporter);
    await navigateToInvestments(page, reporter);
    await openAddInvestmentForm(page, reporter);
    await partialFillAndCancel(page, reporter);
    await confirmCancellation(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});