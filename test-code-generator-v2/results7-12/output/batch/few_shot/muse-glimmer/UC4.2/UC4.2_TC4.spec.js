import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC4, navigateToInvestments, openAddInvestmentForm, insertInvalidData, attemptConfirmInvalid } from './UC4.2_TC4.functions.js';

test("UC4.2_TC4 - Aggiunta nuovo investimento con dati non validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC4", "Aggiunta nuovo investimento con dati non validi");
    await preconditionUC4(page, reporter);
    await navigateToInvestments(page, reporter);
    await openAddInvestmentForm(page, reporter);
    await insertInvalidData(page, reporter);
    await attemptConfirmInvalid(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});